# 项目概述

开销记录：一个个人记账的单页应用。列出日常开销明细，给出合计、均值与分类占比，
支持按分类和关键字筛选，并可添加、删除记录。

使用方是个人用户，用它随手记账和回顾一个月的花销。数据只存在浏览器
`localStorage`，没有账号体系，也没有服务端。

# 仓库职责

- 技术栈：原生 HTML + CSS + JavaScript（ES Module），**零第三方依赖、无构建步骤**
- `server.js` 只是本地预览用的静态文件服务，只用 Node 内置模块
- 负责范围：纯前端。没有后端、没有接口、没有数据库

# 核心模块与路径

- 页面结构与挂载点：`index.html`
- 渲染与事件绑定：`src/app.js`
- 分类常量与示例数据：`src/data.js`
- 筛选与排序：`src/filters.js`
- 金额 / 百分比 / 日期格式化：`src/format.js`
- 合计、平均、最大单笔、分类汇总：`src/stats.js`
- localStorage 读写：`src/storage.js`
- 全部样式：`src/styles.css`
- 本地预览服务：`server.js`
- 单元测试：`tests/*.test.js`
- 数据库迁移：无

# 架构规范

```
index.html → src/app.js（读取状态、调用纯函数、渲染 DOM）
                ↘ data / filters / format / stats / storage
                ↘ src/styles.css
```

- **纯函数与渲染分离**：`filters` / `format` / `stats` 里只放不碰 DOM 的纯函数，
  DOM 操作集中在 `app.js`。新增计算逻辑放进对应模块，不要写进渲染函数里
- **不引入依赖**：不要引入框架、组件库、CSS 框架、打包器或测试框架。
  确有需要时优先用浏览器与 Node 内置能力实现
- **不引入构建步骤**：源码即产物，改完刷新页面就能看到效果。
  不要新增 `package.json` 的 `dependencies`
- **样式统一写在 `src/styles.css`**，用语义化的 class；
  不要在 JS 里拼大段 `style` 字符串，也不要用行内样式（按比例计算的条宽除外）
- **渲染统一用 `document.createElement` / `replaceChildren`**，
  用户输入一律走 `textContent`，不要用 `innerHTML` 拼接用户数据
- **状态只有 `app.js` 里的 `state` 一处**，改完调用 `render()` 重绘；
  不要引入状态管理库，也不要在模块间共享可变变量
- **异常处理**：`localStorage` 不可用时静默降级为仅本次会话有效（已在 `storage.js` 处理），
  其余错误不要静默吞掉
- **日志**：不要留 `console.log` / `console.debug`
- **敏感配置**：本仓没有任何密钥或远端地址，也不要新增 `.env` 或硬编码接口地址

# 常用命令

- 本地预览：`npm start`（默认 http://localhost:4173 ，`PORT=8080 npm start` 换端口）
- 单元测试：`npm test`（Node 自带 test runner，无需安装依赖）
- 安装依赖：无此步骤，本仓没有依赖
- 代码检查：未配置 linter；以 `npm test` 通过 + 页面交互实际点一遍为准

# 分支策略

- 起始分支：`main`
- 任务分支格式：`feat/<英文短描述>` 或 `fix/<英文短描述>`
- 不要直接向 `main` 推送，也不要强推：改动一律走任务分支 + Pull Request
- CI（`.github/workflows/ci.yml`）跑 `npm test`，通过后可以自行合并 PR

# 特殊注意事项

- **金额单位是元**，`amount` 为数字，展示统一走 `formatMoney`；
  不要改变单位含义，也不要引入新的换算
- **记录字段（`id` / `date` / `category` / `note` / `amount`）是存储格式的契约**，
  改字段名会让老用户 `localStorage` 里的数据读不出来，需同时考虑兼容
- `date` 统一为 `YYYY-MM-DD` 字符串，排序直接按字符串比较，不要换成 `Date` 对象
- **分类取值必须来自 `src/data.js` 的 `CATEGORIES`**，样式里 `.tag[data-category]`
  的配色与之一一对应，新增分类要同步补样式
- 页面文案统一使用中文，与现有措辞风格保持一致
