# 太阳系模拟器

一个交互式的太阳、地球、月亮运动模拟网页应用。

## 功能特性

- 🌌 **黑色宇宙背景**：带有闪烁星星点缀
- ☀️ **发光太阳**：位于页面中央，有脉动效果
- 🌍 **地球公转**：蓝色地球沿着白色轨道绕太阳公转
- 🌙 **月球自转**：灰色月亮围绕地球转动
- ⚡ **速度控制**：底部滑动条可调节运动速度（0-10倍）
- ℹ️ **天体信息**：鼠标悬停在天体上显示名称和描述

## 技术实现

- **HTML5**：页面结构
- **CSS3**：样式设计和动画效果
- **JavaScript**：运动逻辑和交互功能
- **Playwright**：端到端测试

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

服务器将在 `http://localhost:53005` 启动

### 3. 访问应用

在浏览器中打开 `http://localhost:53005`

### 4. 生产构建

```bash
npm run build
```

构建产物将生成在 `build/` 目录下

## 测试

### 1. 安装Playwright浏览器

```bash
npx playwright install
```

### 2. 运行测试

```bash
npm test
```

## 项目结构

```
solar-system-simulator/
├─ build/                # 生产构建产物
├─ src/                  # 源代码
│  └─ index.html        # 主页面
├─ tests/               # 测试文件
│  └─ solar-system.spec.js  # Playwright测试
├─ package.json         # 项目配置
└─ README.md           # 项目说明
```

## 使用说明

1. **查看天体信息**：将鼠标悬停在太阳、地球或月亮上
2. **调节运动速度**：拖动底部的滑动条，向左减速，向右加速
3. **暂停运动**：将滑动条拖到最左端（0倍速）

## 浏览器兼容性

- Chrome/Edge (推荐)
- Firefox
- Safari

## 许可证

MIT