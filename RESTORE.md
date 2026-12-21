# 临时回滚说明（教学 UI 重设计之前）

当前 main 的工作树已回到 **v2.10.0**（commit d8a0678），即教学 UI 重设计之前的最后一个发布：
旧版全屏电子云 + 旧顶栏 / 分子样本栏 / Quantum Data / Crystal Lab 界面。

本次回滚同时暂时隐藏了 v2.11.0 起加入的电子云课堂（8 节课）、α-H 酸性可视化、AXON 全局 UI、Cyan Glow 主色、
旋转中心 / α-H 高亮修复和退出课堂按钮 —— 它们完整保存在下面的备份分支与 tag 中。

## 新版保存在哪里

- Git 分支：teaching-ui-redesign（origin/teaching-ui-redesign），指向 v2.12.3 / 0d97bb2
- Tag：v2.12.3；更早的节点还有 v2.11.0（课堂 + α-H）、v2.12.0（AXON）、v2.12.1、v2.12.2

## 恢复新版

查看新版（切换分支）：

    git switch teaching-ui-redesign

回到旧版：

    git switch main

在当前 main 上恢复新版并保留回滚记录（推荐）：

    git log --oneline --grep='rollback' -1   # 找到本次 rollback commit
    git revert --no-edit <rollback-commit>
    git push origin main

也可以在 GitHub 上直接查看 / 切换 teaching-ui-redesign 分支。

## 说明

- sample-cubes/ 是未跟踪数据，回滚没有动它。
- 回滚没有改写 git 历史：v2.11.0–v2.12.3 的提交和 tag 都还在。
- 如果只想回到纸面课堂版（AXON 之前），可以看 v2.11.0 tag。
