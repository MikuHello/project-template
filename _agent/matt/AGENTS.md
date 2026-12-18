# Matt Skills

首次部署、在此启动会话或显式调用 `setup-workspace` 时，在本目录同步一次。业务开发在目标项目进行。

按来源检查 `skills-lock.json`，缺记录或文件则安装，否则更新。

| 来源 | 安装 | 更新 |
| --- | --- | --- |
| Matt 全部 | `npx --yes skills@latest add mattpocock/skills --skill '*' --agent universal --no-gitignore --yes` | `npx --yes skills@latest update --project --source mattpocock/skills --discover --prune --yes` |
| 个人指定 | `npx --yes skills@latest add MikuHello/skills --skill setup-workspace --agent universal --no-gitignore --yes` | `npx --yes skills@latest update --project --source MikuHello/skills --prune --yes` |
