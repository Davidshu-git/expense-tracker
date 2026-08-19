# 开销记录

一个很小的个人记账页面：记一笔日常开销，看看这个月的钱都花在哪儿了。

原生 HTML + CSS + JavaScript 写成，**没有任何第三方依赖**，也不需要打包构建，
克隆下来就能跑。

## 功能

- 概览卡片：合计支出、记录笔数、平均每笔、最大单笔
- 按分类和关键字筛选，两者可叠加
- 分类占比条形图
- 添加、删除记录，数据存在浏览器 `localStorage` 里
- 一键恢复示例数据

## 快速开始

需要 Node.js 18 及以上（只用来起一个静态文件服务，项目本身不依赖 npm 包）。

```bash
git clone https://github.com/Davidshu-git/expense-tracker.git
cd expense-tracker
npm start
```

然后打开 http://localhost:4173 。换端口用 `PORT=8080 npm start`。

也可以用任何顺手的静态服务器，例如 `python3 -m http.server`——页面用的是
原生 ES Module，直接双击 `index.html` 会被浏览器的同源策略拦下来。

## 测试

单元测试用 Node 自带的 test runner，同样不需要装依赖：

```bash
npm test
```

## 目录结构

```text
.
├── index.html          页面结构
├── server.js           本地预览用的静态服务
├── src
│   ├── app.js          渲染与交互
│   ├── data.js         分类常量与示例数据
│   ├── filters.js      筛选与排序
│   ├── format.js       金额、百分比、日期格式化
│   ├── stats.js        合计、均值、分类汇总
│   ├── storage.js      localStorage 读写
│   └── styles.css      全部样式
└── tests               单元测试
```

`src` 下每个文件只做一件事，`app.js` 负责把它们串起来渲染到页面上，
相互之间通过 ES Module 导入，没有全局变量。

## 后续计划

- [ ] 深色模式
- [ ] 按月份切换与月度对比
- [ ] 导出 CSV

## License

MIT
