#!/usr/bin/env bash
# ---------------------------------------------------------------
# 电子云可视化 · 晶体实验室「一键部署并启动本地计算引擎」
#
# 它做四件事：
#   1) 在仓库外准备 Python 环境（默认 ~/.cache/electron-cloud-crystal），
#      安装 crystal-engine/requirements.txt 里固定版本的依赖；
#   2) 启动静态预览 http://127.0.0.1:8080（页面本身，Origin 白名单要求 8080）；
#   3) 启动本地计算引擎 http://127.0.0.1:8765（只监听环回地址）；
#   4) 等引擎 ready 后打开浏览器。
#
# 用法（macOS 可直接双击本文件）：
#   bash "tools/启动晶体实验室.command"             # 部署并启动
#   bash "tools/启动晶体实验室.command" status      # 只看当前状态
#   bash "tools/启动晶体实验室.command" stop        # 停止页面与引擎
#   bash "tools/启动晶体实验室.command" --no-open   # 启动但不打开浏览器
#   bash "tools/启动晶体实验室.command" --no-hold   # 结束时不等回车（脚本调用）
#
# 环境变量：
#   ELECTRON_CLOUD_CRYSTAL_HOME           运行时目录（默认 ~/.cache/electron-cloud-crystal）
#   ELECTRON_CLOUD_CRYSTAL_READY_TIMEOUT  等待引擎 ready 的秒数（默认 1800）
#
# 边界：只启动监听 127.0.0.1 的本地服务；不修改仓库内容；pip 缓存与模型权重都在仓库外。
# 首次运行需要联网下载 PyTorch 与 MACE-MPA-0 权重。Windows 请按 crystal-engine/README.md 手动执行。
# ---------------------------------------------------------------

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RUNTIME="${ELECTRON_CLOUD_CRYSTAL_HOME:-$HOME/.cache/electron-cloud-crystal}"
RUN_DIR="$RUNTIME/run"
PY="$RUNTIME/bin/python"
REQUIREMENTS="$ROOT/crystal-engine/requirements.txt"
ENGINE_SCRIPT="$ROOT/crystal-engine/server.py"
STATIC_PORT=8080
ENGINE_PORT=8765
STATIC_LOG="$RUN_DIR/static.log"
ENGINE_LOG="$RUN_DIR/engine.log"
STATIC_PID_FILE="$RUN_DIR/static.pid"
ENGINE_PID_FILE="$RUN_DIR/engine.pid"
READY_TIMEOUT="${ELECTRON_CLOUD_CRYSTAL_READY_TIMEOUT:-1800}"
PAGE_URL="http://127.0.0.1:$STATIC_PORT/index.html"
HEALTH_URL="http://127.0.0.1:$ENGINE_PORT/v1/health"
LAUNCH_CMD='bash "tools/启动晶体实验室.command"'

MODE=start
OPEN_BROWSER=1
HOLD=1

say()  { printf '%s\n' "$*"; }
warn() { printf '⚠️  %s\n' "$*" >&2; }
die()  { printf '❌ %s\n' "$*" >&2; exit 1; }
have() { command -v "$1" >/dev/null 2>&1; }

usage() {
  sed -n '3,26p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'
}

for argument in "$@"; do
  case "$argument" in
    start|status|stop) MODE="$argument" ;;
    --no-open) OPEN_BROWSER=0 ;;
    --no-hold) HOLD=0 ;;
    -h|--help) usage; exit 0 ;;
    *) usage; die "未知参数：$argument" ;;
  esac
done

listening_pids() { lsof -nP -iTCP:"$1" -sTCP:LISTEN -t 2>/dev/null | tr '\n' ' '; }

http_code() { curl -s -m 3 -o /dev/null -w '%{http_code}' "$1" 2>/dev/null; }

engine_state() {
  local body
  body="$(curl -fsS -m 3 "$HEALTH_URL" 2>/dev/null)"
  if [ -z "$body" ]; then printf 'down'; return; fi
  case "$body" in
    *'"status":"ready"'*)   printf 'ready' ;;
    *'"status":"loading"'*) printf 'loading' ;;
    *)                      printf 'other' ;;
  esac
}

sha256_of() {
  if have shasum; then shasum -a 256 "$1" | awk '{print $1}'
  elif have sha256sum; then sha256sum "$1" | awk '{print $1}'
  else printf 'unknown'; fi
}

ask_yes_no() {
  local answer
  if [ ! -t 0 ]; then return 1; fi
  printf '   %s [y/N] ' "$1"
  read -r answer || return 1
  case "$answer" in y|Y|yes|YES) return 0 ;; *) return 1 ;; esac
}

pick_python() {
  local candidate
  # torch 2.5.1 / mace-torch 0.3.16 的可用轮子覆盖 3.10–3.12；3.13+ 目前没有轮子。
  for candidate in python3.12 python3.11 python3.10; do
    if have "$candidate"; then PYTHON="$candidate"; return 0; fi
  done
  return 1
}

ensure_runtime() {
  if [ -x "$PY" ]; then
    say "→ 已有运行环境：$("$PY" -V 2>&1)"
    return 0
  fi
  say "→ 未发现运行环境，开始在仓库外准备：$RUNTIME"
  if ! pick_python; then
    if have brew; then
      warn "未找到 Python 3.10–3.12（本机 Python 版本与固定依赖不匹配）"
      if ask_yes_no "现在用 Homebrew 安装 python@3.12？"; then
        brew install python@3.12 || die "brew install python@3.12 失败，请查看上方输出。"
        hash -r 2>/dev/null || true
        pick_python || die "安装后仍未找到 python3.12，请检查 PATH。"
      else
        die "已取消。请安装 Python 3.12 后重试（见 crystal-engine/README.md）。"
      fi
    else
      die "未找到 Python 3.10–3.12，也没有 Homebrew。请先安装 Python 3.12（https://www.python.org/downloads/）后重试。"
    fi
  fi
  say "   使用解释器：$("$PYTHON" -V 2>&1)（$PYTHON）"
  "$PYTHON" -m venv "$RUNTIME" || die "创建虚拟环境失败：$RUNTIME"
  "$PY" -m pip install --upgrade pip >/dev/null 2>&1 || warn "pip 自升级失败，继续。"
}

ensure_dependencies() {
  local stamp="$RUN_DIR/requirements.sha256" want have_sum
  mkdir -p "$RUN_DIR"
  want="$(sha256_of "$REQUIREMENTS")"
  have_sum="$(cat "$stamp" 2>/dev/null || printf '')"
  if [ "$want" = "$have_sum" ] && "$PY" -c 'import ase, mace, torch' >/dev/null 2>&1; then
    say "→ 依赖已就绪（ase / mace-torch / torch）"
    return 0
  fi
  say "→ 安装依赖（首次会下载 PyTorch 等，约 1–3 GB，请耐心等待）"
  "$PY" -m pip install -r "$REQUIREMENTS" || die "依赖安装失败，请查看上方 pip 输出。"
  "$PY" -c 'import ase, mace, torch' >/dev/null 2>&1 || die "依赖装好后仍无法导入 ase / mace / torch。"
  printf '%s\n' "$want" > "$stamp"
}

start_engine_process() {
  mkdir -p "$RUN_DIR"
  say "→ 启动本地计算引擎（127.0.0.1:$ENGINE_PORT）"
  : > "$ENGINE_LOG"
  ( cd "$ROOT/crystal-engine" && nohup "$PY" "$ENGINE_SCRIPT" >>"$ENGINE_LOG" 2>&1 & printf '%s\n' "$!" > "$ENGINE_PID_FILE" )
}

wait_ready() {
  local waited=0 state pid
  say "→ 等待引擎就绪（首次运行要下载 MACE-MPA-0 权重，可能几分钟；日志：$ENGINE_LOG）"
  while [ "$waited" -lt "$READY_TIMEOUT" ]; do
    state="$(engine_state)"
    case "$state" in
      ready)
        say "   ✅ 引擎就绪（$HEALTH_URL）"
        return 0
        ;;
      loading)
        printf '   模型加载中…已等待 %ss\r' "$waited"
        ;;
      down)
        pid="$(cat "$ENGINE_PID_FILE" 2>/dev/null || printf '')"
        if [ -n "$pid" ] && ! kill -0 "$pid" 2>/dev/null; then
          warn "引擎进程已退出，日志末尾："
          tail -n 20 "$ENGINE_LOG" 2>/dev/null | sed 's/^/     /' >&2
          return 1
        fi
        printf '   等待引擎监听端口…已等待 %ss\r' "$waited"
        ;;
      *)
        printf '   引擎响应异常，继续等待…已等待 %ss\r' "$waited"
        ;;
    esac
    sleep 2
    waited=$((waited + 2))
  done
  printf '\n'
  warn "等待超过 ${READY_TIMEOUT}s 仍未就绪；日志：$ENGINE_LOG"
  return 1
}

static_python() {
  if have python3; then printf 'python3'; elif [ -x "$PY" ]; then printf '%s' "$PY"; else printf 'python'; fi
}

start_static_process() {
  local pids; pids="$(listening_pids "$STATIC_PORT")"
  if [ -n "$pids" ]; then
    if [ "$(http_code "http://127.0.0.1:$STATIC_PORT/index.html")" = "200" ]; then
      say "→ 静态预览已在 8080 运行，跳过启动"
      return 0
    fi
    warn "端口 $STATIC_PORT 被其他程序占用（PID：$pids），且未提供本页。引擎只接受来自 http://127.0.0.1:8080 / http://localhost:8080 的页面；请先关闭占用进程后重跑本脚本。"
    return 1
  fi
  mkdir -p "$RUN_DIR"
  say "→ 启动静态预览（$PAGE_URL）"
  : > "$STATIC_LOG"
  ( cd "$ROOT" && nohup "$(static_python)" -m http.server "$STATIC_PORT" --bind 127.0.0.1 >>"$STATIC_LOG" 2>&1 & printf '%s\n' "$!" > "$STATIC_PID_FILE" )
  sleep 1
  if [ "$(http_code "http://127.0.0.1:$STATIC_PORT/index.html")" != "200" ]; then
    warn "静态预览似乎未启动成功，日志：$STATIC_LOG"
    return 1
  fi
  return 0
}

open_page() {
  if [ "$OPEN_BROWSER" -eq 0 ]; then
    say "请在浏览器打开：$PAGE_URL"
    return 0
  fi
  if have open; then open "$PAGE_URL" >/dev/null 2>&1 || say "请手动打开：$PAGE_URL"
  elif have xdg-open; then xdg-open "$PAGE_URL" >/dev/null 2>&1 &
  else say "请手动打开：$PAGE_URL"
  fi
}

kill_recorded() {
  local file="$1" port="$2" name="$3" pattern="$4" pid
  pid="$(cat "$file" 2>/dev/null || printf '')"
  if [ -z "$pid" ] || ! kill -0 "$pid" 2>/dev/null; then
    local fallback; fallback="$(listening_pids "$port")"
    if [ -n "$fallback" ]; then
      say "· $name：没有本脚本记录的进程；$port 端口上还有 PID $fallback，未自动结束（避免误杀）。"
    else
      say "· $name：未在运行。"
    fi
    return 0
  fi
  if ps -p "$pid" -o command= 2>/dev/null | grep -q "$pattern"; then
    kill "$pid" 2>/dev/null && say "· 已停止 $name（PID $pid）"
  else
    say "· $name：PID $pid 已不是本脚本启动的进程，跳过。"
  fi
}

do_status() {
  local state pids
  say "项目目录：$ROOT"
  say "运行时目录：$RUNTIME"
  state="$(engine_state)"
  case "$state" in
    ready)   say "计算引擎：✅ 已就绪（$HEALTH_URL）" ;;
    loading) say "计算引擎：⏳ 正在加载模型（$HEALTH_URL）" ;;
    other)   say "计算引擎：⚠️ 端口有响应但不是预期状态（$HEALTH_URL）" ;;
    down)
      pids="$(listening_pids "$ENGINE_PORT")"
      if [ -n "$pids" ]; then say "计算引擎：⚠️ $ENGINE_PORT 被 PID $pids 占用但无响应"
      else say "计算引擎：❌ 未运行"; fi
      ;;
  esac
  if [ "$(http_code "http://127.0.0.1:$STATIC_PORT/index.html")" = "200" ]; then
    say "静态预览：✅ $PAGE_URL"
  else
    pids="$(listening_pids "$STATIC_PORT")"
    if [ -n "$pids" ]; then say "静态预览：⚠️ $STATIC_PORT 被 PID $pids 占用但未提供本页"
    else say "静态预览：❌ 未运行"; fi
  fi
  say "日志：$ENGINE_LOG / $STATIC_LOG"
  say "启动：$LAUNCH_CMD"
}

do_stop() {
  say "停止晶体实验室的本地服务："
  kill_recorded "$ENGINE_PID_FILE" "$ENGINE_PORT" "计算引擎" "server.py"
  kill_recorded "$STATIC_PID_FILE" "$STATIC_PORT" "静态预览" "http.server"
}

if [ "$MODE" = status ]; then do_status; exit 0; fi
if [ "$MODE" = stop ]; then do_stop; exit 0; fi

say "电子云可视化 · 晶体实验室 一键启动"
say "项目目录：$ROOT"
say ""

engine_now="$(engine_state)"
if [ "$engine_now" = ready ]; then
  say "→ 计算引擎已在运行，跳过启动"
elif [ "$engine_now" = loading ]; then
  say "→ 计算引擎已在加载模型，等待就绪"
  wait_ready || exit 1
elif [ -n "$(listening_pids "$ENGINE_PORT")" ]; then
  warn "$ENGINE_PORT 端口已被占用，但不是本引擎的响应。若是此前遗留的进程，先执行：$LAUNCH_CMD stop"
  exit 1
else
  ensure_runtime || exit 1
  ensure_dependencies || exit 1
  start_engine_process
  wait_ready || exit 1
fi

start_static_process || true
open_page

say ""
say "完成。页面：$PAGE_URL"
say "引擎：$HEALTH_URL（仅监听 127.0.0.1）"
say "日志：$ENGINE_LOG"
say "停止：$LAUNCH_CMD stop"

if [ "$HOLD" -eq 1 ] && [ -t 0 ]; then
  printf '\n按回车键关闭此窗口（引擎与页面继续在后台运行）… '
  read -r _ || true
fi
