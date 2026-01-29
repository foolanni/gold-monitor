# 贵金属实时监控

一个轻量级的贵金属实时价格监控桌面应用，支持 Windows 和 macOS。

## 功能特点

- 实时监控黄金、白银、铂金国际价格
- 24小时涨跌幅实时显示
- 迷你走势图直观展示价格趋势
- 窗口置顶功能，随时掌握行情
- 自动刷新（每60秒更新数据）
- 深色主题界面，护眼舒适

## 技术栈

- **框架**: Tauri 2.0 (Rust + Web)
- **前端**: React 18 + TypeScript
- **样式**: Tailwind CSS 4
- **图表**: Recharts

## 开发

### 前置要求

- Node.js 18+
- Rust (最新稳定版)
- 系统依赖 (参考 Tauri 文档)

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run tauri dev
```

### 构建发布版

```bash
npm run tauri build
```

构建产物：
- Windows: `src-tauri/target/release/bundle/msi/贵金属监控_0.1.0_x64.msi`
- macOS: `src-tauri/target/release/bundle/dmg/贵金属监控_0.1.0_aarch64.dmg`

## 配置真实价格 API

默认使用模拟数据。要获取真实贵金属价格，请：

1. 注册 [GoldAPI.io](https://www.goldapi.io/) 获取免费 API Key（每月100次请求）

2. 编辑 `src/hooks/useGoldPrice.ts`：

```typescript
const API_CONFIG = {
  goldApiKey: 'your-api-key-here',  // 填入你的 API Key
  useRealApi: true,  // 改为 true
};
```

## 使用说明

- **拖动窗口**: 按住标题栏拖动
- **置顶切换**: 点击标题栏的📌图标
- **手动刷新**: 点击刷新按钮
- **最小化**: 点击 `-` 按钮
- **关闭**: 点击 `×` 按钮

## 项目结构

```
gold-monitor/
├── src/                    # React 前端
│   ├── components/         # UI 组件
│   │   ├── TitleBar.tsx   # 自定义标题栏
│   │   ├── PriceCard.tsx  # 价格卡片
│   │   └── MiniChart.tsx  # 迷你走势图
│   ├── hooks/
│   │   └── useGoldPrice.ts # 价格获取 Hook
│   └── App.tsx            # 主应用
├── src-tauri/             # Tauri Rust 后端
│   ├── src/
│   ├── Cargo.toml
│   └── tauri.conf.json    # 应用配置
└── package.json
```

## 许可证

MIT
