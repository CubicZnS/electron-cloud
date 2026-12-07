#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""电子云可视化 · 晶体实验室：跨平台本地引擎启动器（Windows / macOS / Linux）

与 tools/启动晶体实验室.command（macOS/Linux 的 bash 版）职责一致：
  1) 在仓库外准备 Python 环境，安装 crystal-engine/requirements.txt 里的固定依赖；
  2) 启动静态预览 http://127.0.0.1:8080（引擎 Origin 白名单要求 8080）；
  3) 启动本地计算引擎 http://127.0.0.1:8765（只监听环回地址）；
  4) 等 /v1/health 变成 ready 后打开浏览器。

用法：
  python tools/start_crystal_lab.py start [--no-open] [--no-hold]
  python tools/start_crystal_lab.py status
  python tools/start_crystal_lab.py stop

Windows 由 tools/start-crystal-lab.bat 调用（.bat 只负责先找到任意可用的 Python）。
环境变量：ELECTRON_CLOUD_CRYSTAL_HOME 改运行时目录，
          ELECTRON_CLOUD_CRYSTAL_READY_TIMEOUT 改等待 ready 的秒数（默认 1800）。
本脚本只用标准库，可以在裸系统 Python 下运行；不写入仓库，不下载模型以外的任何东西。
"""

import argparse
import hashlib
import json
import os
import shutil
import socket
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IS_WINDOWS = os.name == "nt"
STATIC_PORT = 8080
ENGINE_PORT = 8765
MIN_PYTHON = (3, 10)
MAX_PYTHON = (3, 12)          # torch 2.5.1 / mace-torch 0.3.16 目前没有 3.13+ 的轮子
PAGE_URL = "http://127.0.0.1:%d/index.html" % STATIC_PORT
HEALTH_URL = "http://127.0.0.1:%d/v1/health" % ENGINE_PORT
LAUNCHER_HINT = ("start-crystal-lab.bat" if IS_WINDOWS else 'bash "tools/启动晶体实验室.command"')

_OPENER = urllib.request.build_opener(urllib.request.ProxyHandler({}))   # 绕过系统代理，只连本机


def say(message=""):
    print(message, flush=True)


def warn(message):
    print("⚠️  %s" % message, file=sys.stderr, flush=True)


def die(message):
    print("❌ %s" % message, file=sys.stderr, flush=True)
    raise SystemExit(1)


def runtime_dir():
    override = os.environ.get("ELECTRON_CLOUD_CRYSTAL_HOME")
    if override:
        return Path(override).expanduser()
    if IS_WINDOWS:
        base = os.environ.get("LOCALAPPDATA") or os.path.expanduser("~")
        return Path(base) / "electron-cloud-crystal"
    return Path("~/.cache/electron-cloud-crystal").expanduser()


def venv_python(runtime):
    return runtime / ("Scripts/python.exe" if IS_WINDOWS else "bin/python")


def ready_timeout():
    try:
        return max(30, int(os.environ.get("ELECTRON_CLOUD_CRYSTAL_READY_TIMEOUT", "1800")))
    except ValueError:
        return 1800


def port_open(port):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.settimeout(1.0)
        return sock.connect_ex(("127.0.0.1", port)) == 0


def http_get(url, timeout=3.0):
    """返回 (状态码, 文本)；连不上返回 (None, None)。"""
    try:
        with _OPENER.open(url, timeout=timeout) as response:
            return response.status, response.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as error:
        return error.code, ""
    except Exception:
        return None, None


def engine_health():
    status, body = http_get(HEALTH_URL)
    if status != 200 or not body:
        return None
    try:
        return json.loads(body)
    except ValueError:
        return None


def engine_state():
    health = engine_health()
    if health is None:
        return "occupied" if port_open(ENGINE_PORT) else "down"
    state = health.get("status")
    if state == "ready":
        return "ready"
    if state == "loading":
        return "loading"
    return "other"


def python_version(argv):
    try:
        result = subprocess.run(
            list(argv) + ["-c", "import sys;print('%d.%d' % sys.version_info[:2])"],
            capture_output=True, text=True, timeout=30)
    except Exception:
        return None
    if result.returncode != 0:
        return None
    try:
        major, minor = result.stdout.strip().split(".")[:2]
        return int(major), int(minor)
    except ValueError:
        return None


def python_candidates():
    """按优先级列出可用于建 venv 的解释器调用前缀。"""
    candidates = []
    if IS_WINDOWS:
        py = shutil.which("py")
        if py:
            for version in ("3.12", "3.11", "3.10"):
                candidates.append([py, "-" + version])
    for name in ("python3.12", "python3.11", "python3.10"):
        found = shutil.which(name)
        if found:
            candidates.append([found])
    for name in (("python.exe", "python3") if IS_WINDOWS else ("python3", "python")):
        found = shutil.which(name)
        if found:
            candidates.append([found])
    return candidates


def find_interpreter():
    for argv in python_candidates():
        version = python_version(argv)
        if version and MIN_PYTHON <= version <= MAX_PYTHON:
            return argv, version
    return None, None


def install_python():
    """没有 3.10–3.12 时尝试用系统包管理器装一个（需要用户确认）。"""
    if IS_WINDOWS:
        winget = shutil.which("winget")
        if not winget:
            return False
        say("→ 未找到 Python 3.10–3.12，准备用 winget 安装 Python 3.12")
        if not ask_yes_no("现在执行 winget install -e --id Python.Python.3.12 ？"):
            return False
        subprocess.run([winget, "install", "-e", "--id", "Python.Python.3.12",
                        "--accept-source-agreements", "--accept-package-agreements"])
        return True
    brew = shutil.which("brew")
    if not brew:
        return False
    say("→ 未找到 Python 3.10–3.12，准备用 Homebrew 安装 python@3.12")
    if not ask_yes_no("现在执行 brew install python@3.12 ？"):
        return False
    subprocess.run([brew, "install", "python@3.12"])
    return True


def ask_yes_no(question):
    if not sys.stdin or not sys.stdin.isatty():
        return False
    try:
        return input("   %s [y/N] " % question).strip().lower() in ("y", "yes")
    except EOFError:
        return False


def ensure_runtime(runtime):
    venv_py = venv_python(runtime)
    if venv_py.exists():
        version = python_version([str(venv_py)])
        say("→ 已有运行环境：%s%s" % (runtime, ("（Python %d.%d）" % version) if version else ""))
        return
    say("→ 未发现运行环境，开始在仓库外准备：%s" % runtime)
    argv, version = find_interpreter()
    if argv is None and install_python():
        argv, version = find_interpreter()
    if argv is None:
        die("未找到 Python 3.10–3.12。请安装 Python 3.12（https://www.python.org/downloads/）后重试；"
            "详细步骤见 crystal-engine/README.md。")
    say("   使用解释器：Python %d.%d（%s）" % (version[0], version[1], " ".join(argv)))
    runtime.parent.mkdir(parents=True, exist_ok=True)
    result = subprocess.run(list(argv) + ["-m", "venv", str(runtime)])
    if result.returncode != 0 or not venv_python(runtime).exists():
        die("创建虚拟环境失败：%s" % runtime)
    subprocess.run([str(venv_python(runtime)), "-m", "pip", "install", "--upgrade", "pip"],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def file_sha256(path):
    digest = hashlib.sha256()
    with open(path, "rb") as handle:
        for chunk in iter(lambda: handle.read(65536), b""):
            digest.update(chunk)
    return digest.hexdigest()


def dependencies_ok(venv_py):
    try:
        result = subprocess.run([str(venv_py), "-c", "import ase, mace, torch"], timeout=300)
    except Exception:
        return False
    return result.returncode == 0


def ensure_dependencies(runtime, run_dir):
    requirements = ROOT / "crystal-engine" / "requirements.txt"
    venv_py = venv_python(runtime)
    run_dir.mkdir(parents=True, exist_ok=True)
    stamp = run_dir / "requirements.sha256"
    want = file_sha256(requirements)
    have = stamp.read_text().strip() if stamp.exists() else ""
    if want == have and dependencies_ok(venv_py):
        say("→ 依赖已就绪（ase / mace-torch / torch）")
        return
    say("→ 安装依赖（首次会下载 PyTorch 等，约 1–3 GB，请耐心等待）")
    result = subprocess.run([str(venv_py), "-m", "pip", "install", "-r", str(requirements)])
    if result.returncode != 0:
        die("依赖安装失败，请查看上方 pip 输出。")
    if not dependencies_ok(venv_py):
        die("依赖装好后仍无法导入 ase / mace / torch。")
    stamp.write_text(want)


def spawn(argv, cwd, log_path):
    """后台启动一个与当前终端解耦的进程，返回 PID。"""
    log_path.parent.mkdir(parents=True, exist_ok=True)
    with open(log_path, "ab") as log:
        kwargs = dict(cwd=str(cwd), stdin=subprocess.DEVNULL, stdout=log, stderr=log, close_fds=True)
        if IS_WINDOWS:
            flags = subprocess.CREATE_NEW_PROCESS_GROUP | getattr(subprocess, "DETACHED_PROCESS", 0x00000008)
            kwargs["creationflags"] = flags
        else:
            kwargs["start_new_session"] = True
        process = subprocess.Popen(list(argv), **kwargs)
    return process.pid


def process_alive(pid):
    if pid <= 0:
        return False
    if IS_WINDOWS:
        result = subprocess.run(["tasklist", "/FI", "PID eq %d" % pid, "/NH", "/FO", "CSV"],
                                capture_output=True, text=True)
        return ("%d" % pid) in result.stdout
    try:
        os.kill(pid, 0)
        return True
    except OSError:
        return False


def process_matches(pid, needle):
    """确认 PID 仍然是本脚本启动的那个进程（避免误杀）。"""
    if IS_WINDOWS:
        result = subprocess.run(["tasklist", "/FI", "PID eq %d" % pid, "/NH", "/FO", "CSV"],
                                capture_output=True, text=True)
        return result.stdout.lower().startswith('"python')
    result = subprocess.run(["ps", "-p", str(pid), "-o", "command="], capture_output=True, text=True)
    return needle in result.stdout


def kill_pid(pid):
    if IS_WINDOWS:
        subprocess.run(["taskkill", "/PID", str(pid), "/T", "/F"],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    else:
        try:
            os.kill(pid, 15)
        except OSError:
            pass


def read_pid(path):
    try:
        return int(path.read_text().strip())
    except Exception:
        return 0


def tail(path, lines=20):
    try:
        content = path.read_text(errors="replace").splitlines()
    except Exception:
        return []
    return content[-lines:]


def start_engine(runtime, run_dir):
    say("→ 启动本地计算引擎（127.0.0.1:%d）" % ENGINE_PORT)
    log = run_dir / "engine.log"
    log.write_bytes(b"")
    engine = ROOT / "crystal-engine" / "server.py"
    pid = spawn([str(venv_python(runtime)), str(engine)], ROOT / "crystal-engine", log)
    (run_dir / "engine.pid").write_text(str(pid))
    return pid


def wait_ready(runtime, run_dir):
    timeout = ready_timeout()
    waited = 0
    say("→ 等待引擎就绪（首次运行要下载 MACE-MPA-0 权重，可能几分钟；日志：%s）" % (run_dir / "engine.log"))
    while waited < timeout:
        state = engine_state()
        if state == "ready":
            say("   ✅ 引擎就绪（%s）" % HEALTH_URL)
            return True
        pid = read_pid(run_dir / "engine.pid")
        if state == "down" and pid and not process_alive(pid):
            warn("引擎进程已退出，日志末尾：")
            for line in tail(run_dir / "engine.log"):
                print("     " + line, file=sys.stderr)
            return False
        label = {"loading": "模型加载中", "down": "等待引擎监听端口", "occupied": "端口被占用但无响应"}.get(state, "引擎响应异常")
        say("   %s…已等待 %ds" % (label, waited))
        time.sleep(5)
        waited += 5
    warn("等待超过 %ds 仍未就绪；日志：%s" % (timeout, run_dir / "engine.log"))
    return False


def static_python(runtime):
    venv_py = venv_python(runtime)
    if venv_py.exists():
        return str(venv_py)
    argv, _ = find_interpreter()
    return " ".join(argv) if argv else sys.executable


def start_static(runtime, run_dir):
    code, _ = http_get("http://127.0.0.1:%d/index.html" % STATIC_PORT, timeout=3)
    if code == 200:
        say("→ 静态预览已在 %d 运行，跳过启动" % STATIC_PORT)
        return True
    if port_open(STATIC_PORT):
        warn("端口 %d 被其他程序占用，且未提供本页。引擎只接受来自 http://127.0.0.1:8080 的页面请求；"
             "请先关闭占用进程后重跑。" % STATIC_PORT)
        return False
    say("→ 启动静态预览（%s）" % PAGE_URL)
    log = run_dir / "static.log"
    log.write_bytes(b"")
    pid = spawn([static_python(runtime), "-m", "http.server", str(STATIC_PORT), "--bind", "127.0.0.1"],
                ROOT, log)
    (run_dir / "static.pid").write_text(str(pid))
    for _ in range(10):
        time.sleep(0.5)
        code, _ = http_get("http://127.0.0.1:%d/index.html" % STATIC_PORT, timeout=3)
        if code == 200:
            return True
    warn("静态预览似乎未启动成功，日志：%s" % log)
    return False


def open_page(no_open):
    if no_open:
        say("请在浏览器打开：%s" % PAGE_URL)
        return
    try:
        if IS_WINDOWS:
            os.startfile(PAGE_URL)                     # noqa: S606 - 打开本机页面
        elif sys.platform == "darwin":
            subprocess.run(["open", PAGE_URL])
        else:
            subprocess.run(["xdg-open", PAGE_URL])
    except Exception:
        say("请手动打开：%s" % PAGE_URL)


def stop_recorded(run_dir, name, pid_file, port, needle):
    pid = read_pid(run_dir / pid_file)
    if pid and process_alive(pid):
        if process_matches(pid, needle):
            kill_pid(pid)
            say("· 已停止 %s（PID %d）" % (name, pid))
        else:
            say("· %s：PID %d 已不是本脚本启动的进程，跳过。" % (name, pid))
        return
    if port_open(port):
        say("· %s：没有本脚本记录的进程；%d 端口上有其他程序在监听，未自动结束（避免误杀）。" % (name, port))
    else:
        say("· %s：未在运行。" % name)


def do_status(runtime, run_dir):
    say("项目目录：%s" % ROOT)
    say("运行时目录：%s" % runtime)
    say("平台：%s（Python %d.%d）" % (sys.platform, sys.version_info[0], sys.version_info[1]))
    venv_py = venv_python(runtime)
    if venv_py.exists():
        version = python_version([str(venv_py)])
        say("运行环境：✅ %s%s" % (venv_py, ("（Python %d.%d）" % version) if version else ""))
        say("依赖：%s" % ("✅ ase / mace-torch / torch 可导入" if dependencies_ok(venv_py) else "❌ 缺失或不完整"))
    else:
        say("运行环境：❌ 未创建（首次运行一键启动脚本时自动创建）")
    state = engine_state()
    say("计算引擎：" + {"ready": "✅ 已就绪（%s）" % HEALTH_URL,
                       "loading": "⏳ 正在加载模型（%s）" % HEALTH_URL,
                       "other": "⚠️ 端口有响应但不是预期状态（%s）" % HEALTH_URL,
                       "occupied": "⚠️ %d 被占用但无响应" % ENGINE_PORT,
                       "down": "❌ 未运行"}[state])
    code, _ = http_get("http://127.0.0.1:%d/index.html" % STATIC_PORT, timeout=3)
    if code == 200:
        say("静态预览：✅ %s" % PAGE_URL)
    elif port_open(STATIC_PORT):
        say("静态预览：⚠️ %d 被占用但未提供本页" % STATIC_PORT)
    else:
        say("静态预览：❌ 未运行")
    say("日志：%s / %s" % (run_dir / "engine.log", run_dir / "static.log"))
    say("启动：%s" % LAUNCHER_HINT)


def do_stop(runtime, run_dir):
    say("停止晶体实验室的本地服务：")
    stop_recorded(run_dir, "计算引擎", "engine.pid", ENGINE_PORT, "server.py")
    stop_recorded(run_dir, "静态预览", "static.pid", STATIC_PORT, "http.server")


def main():
    parser = argparse.ArgumentParser(description="晶体实验室本地引擎启动器")
    parser.add_argument("command", nargs="?", default="start", choices=["start", "status", "stop"])
    parser.add_argument("--no-open", action="store_true", help="启动后不打开浏览器")
    parser.add_argument("--no-hold", action="store_true", help="结束时不等回车（脚本调用）")
    arguments = parser.parse_args()

    runtime = runtime_dir()
    run_dir = runtime / "run"

    if arguments.command == "status":
        do_status(runtime, run_dir)
        return 0
    if arguments.command == "stop":
        do_stop(runtime, run_dir)
        return 0

    say("电子云可视化 · 晶体实验室 一键启动")
    say("项目目录：%s" % ROOT)
    say("")
    state = engine_state()
    if state == "ready":
        say("→ 计算引擎已在运行，跳过启动")
    elif state == "loading":
        say("→ 计算引擎已在加载模型，等待就绪")
        if not wait_ready(runtime, run_dir):
            return 1
    elif state == "occupied":
        warn("%d 端口已被占用，但不是本引擎的响应。若是此前遗留的进程，先执行：%s stop" % (ENGINE_PORT, LAUNCHER_HINT))
        return 1
    else:
        try:
            ensure_runtime(runtime)
            ensure_dependencies(runtime, run_dir)
        except SystemExit:
            return 1
        start_engine(runtime, run_dir)
        if not wait_ready(runtime, run_dir):
            return 1

    start_static(runtime, run_dir)
    open_page(arguments.no_open)
    say("")
    say("完成。页面：%s" % PAGE_URL)
    say("引擎：%s（仅监听 127.0.0.1）" % HEALTH_URL)
    say("日志：%s" % (run_dir / "engine.log"))
    say("停止：%s stop" % LAUNCHER_HINT)
    if not arguments.no_hold and sys.stdin and sys.stdin.isatty():
        try:
            input("\n按回车键关闭此窗口（引擎与页面继续在后台运行）… ")
        except EOFError:
            pass
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
