# Matt Skills

- 仅在本目录启动会话时，开工前同步一次 Matt Skills。
  - 缺少 `skills-lock.json`：`npx --yes skills@latest add mattpocock/skills --skill '*' --agent universal --no-gitignore --yes`
  - 已有 `skills-lock.json`：`npx --yes skills@latest update --project --source mattpocock/skills --discover --yes`
- 在 `project/` 下对应的项目目录开展工作。
