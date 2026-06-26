# Hungry Cat · 今天吃什么

一个移动端优先的手绘风随机餐厅推荐网页应用，帮你在深圳南山区决定「今天吃什么」。

## 快速开始

```bash
npm install
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

## 环境变量

复制 `.env.example` 为 `.env.local`：

```bash
cp .env.example .env.local
```

| 变量 | 说明 |
|------|------|
| `AMAP_WEB_KEY` | 高德地图 Web 服务 API Key（可选，无 Key 时使用本地 seed 数据） |
| `NEXT_PUBLIC_DEFAULT_CITY` | 默认城市 |
| `NEXT_PUBLIC_DEFAULT_DISTRICT` | 默认区域 |

## 技术栈

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** — 手绘感动画
- **Zustand** — 状态管理
- **Web Audio API** — 程序化音效

## 页面

| 路径 | 说明 |
|------|------|
| `/` | 首页开场动画 + 餐段选择 |
| `/pick?meal=breakfast\|lunch\|dinner` | 随机推荐流程 |
| `/saved` | 收藏的餐厅 |

## API

```
GET /api/restaurants?meal=breakfast&lat=22.53&lng=113.93&radius=3000&area=科技园
```

有 `AMAP_WEB_KEY` 时从高德 POI 拉取真实数据，失败时自动 fallback 到 seed 数据。

## 部署

```bash
npm run build
npm start
```

可直接部署到 [Vercel](https://vercel.com)，记得在环境变量中配置 `AMAP_WEB_KEY`。

## 项目结构

```
src/
├── app/              # 页面 & API
├── components/       # UI 组件
├── data/             # Seed 数据
├── lib/              # 工具函数
├── store/            # Zustand store
└── types/            # TypeScript 类型
```
