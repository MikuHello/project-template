# project-template

## 发给 Agent

```text
请读取 https://github.com/MikuHello/project-template/blob/main/README.md，按「初始化 project」的步骤配置。
```

## 目录结构

本仓库提供 `project/` 模板，查看仓库目录树 `git ls-tree -d -r --name-only HEAD` 了解模板结构。

## 初始化 project

1. 对齐 `project/` 路径，未指定则询问。
2. 下载 [模板 ZIP](https://github.com/MikuHello/project-template/archive/refs/heads/main.zip)（不走 clone 防止污染目录），将包内顶层目录的内容解压到 `project/`，只补缺项。

3. 建好目标目录，再按下表建立相对链接。

   | 链接 | 相对目标 |
   |---|---|
   | `_agent/matt/.claude/skills` | `../.agents/skills` |
