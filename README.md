# NVDA Wheel Tracker

一个用于记录、追踪和复盘 NVDA Wheel 策略中 CSP、CC、股票持仓、IBKR 融资、JAAA 现金管理与风险提醒的个人交易运营 Web App。

## 功能

- Dashboard：查看 cycle、未结束期权、NVDA 持仓、JAAA 市值、融资余额、净现金和提醒。
- Wheel Cycles：管理每一轮 CSP -> 指派 -> 持股 -> CC -> 结束/复盘。
- Trade Ledgers：记录期权、股票、现金/融资、JAAA 流水。
- Reviews：保存每轮收益拆解和复盘结论。
- Demo：默认空白，点击“加载演示数据”可导入示例数据。

## 本地运行

直接打开 `index.html`，或运行：

```bash
npm run start
```

然后访问 `http://127.0.0.1:8765`。

## 数据说明

当前 MVP 是零依赖静态版本，数据保存在浏览器 `localStorage` 中，不会上传到服务器。它用于记录、提醒和复盘，不构成投资建议。
