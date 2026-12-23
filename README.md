# 校园自习室空位查询（3 人小组路演示例项目）

本仓库用于 **TeamWork LaneKeeper** 路演现场演示「3 人分工 → 文件边界约束 → GitHub 公开仓库提交核对」的完整链路。

## 3 人分工与分支对应关系

| 分工 | 负责分支 | 约定文件范围 | 路演检查预期结果 |
|---|---|---|---|
| 1. 前端页面与空位列表 | `feat/frontend` | `web/index.html`、`web/app.js`、`web/style.css` | **通过（pass）**：文件齐全、无越界、已开 PR 回应全部验收项 |
| 2. 后端接口与房间数据 | `feat/api` | `api/server.js`、`api/rooms.json` | **要补（warn）**：文件齐全、无越界，但尚未开 PR 回应验收项 |
| 3. 测试脚本与部署文档 | `feat/docs` | `tests/smoke.mjs`、`docs/DEPLOY.md` | **缺少文件（fail）**：缺少 `docs/DEPLOY.md`，且越界改了 `web/app.js` |
