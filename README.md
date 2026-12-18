# project-template

## 发给 Agent

```text
请读取 https://github.com/MikuHello/project-template/blob/main/README.md，按「初始化 project」的步骤配置。
```

## 初始化 project

1. 确认目标目录，未指定时询问。需要 Node.js 20+ 和 npx。
2. 将[模板 ZIP](https://github.com/MikuHello/project-template/archive/refs/heads/main.zip) 解压到目标目录之外的全新临时目录，进入含 `setup.mjs` 的目录，运行 `node setup.mjs "<目标绝对路径>"`。
3. 成功后按模板中的 [AGENTS.md](_agent/matt/AGENTS.md) 在目标 `_agent/matt` 同步一次。已有规则不同则提示合并，保留本地修改。
4. 确认同步成功，且通过 `.claude/skills` 能读取`setup-matt-pocock-skills` 和 `setup-workspace` 的 `SKILL.md`。报告未完成项。

目录以仓库为准，空目录提交 `.gitkeep`。复用已有目录，保留同名文件，遇到类型或链接冲突时停止。跳过 Git 管理文件、占位文件和根目录的 `setup.mjs`、`README.md`。Claude Code 共用 `.agents/skills`，Windows 无符号链接权限时使用目录联接，移动后需检查联接目标。
