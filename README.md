# 太阳、地球、月亮运动模拟

一个基于HTML5 Canvas的太阳、地球、月亮运动模拟互动网页。

## 功能特性

- 🌌 纯黑色宇宙背景，带有闪烁的星星点缀
- ☀️ 发光的太阳位于页面中央
- 🌍 蓝色地球沿白色轨道绕太阳公转
- 🌙 灰色月亮围绕地球转动
- 🎛️ 底部滑动条控制运动速度（0% - 100%）
- 💬 鼠标悬停在天体上显示详细信息

## 技术栈

- HTML5 Canvas
- JavaScript (ES6+)
- CSS3
- Playwright (测试)

## 安装与运行

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

服务器将在 http://localhost:35349 启动

### 3. 生产构建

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
sun-earth-moon/
├─ build/                # 生产构建产物
├─ tests/               # Playwright测试文件
├─ index.html           # 主HTML文件
├─ styles.css           # 样式文件
├─ script.js            # JavaScript逻辑
├─ package.json         # 项目配置
└─ README.md            # 项目说明
```

## 使用说明

1. 打开浏览器访问 http://localhost:35349
2. 拖动底部的速度滑块控制天体运动速度
3. 将鼠标悬停在太阳、地球或月亮上查看详细信息
4. 滑块拖到最左端（0%）时天体静止，拖到最右端（100%）时速度最快

## 天体信息

### 太阳
- 表面温度：约5500°C
- 质量：占太阳系总质量的99.86%
- 描述：太阳系的中心天体

### 地球
- 平均温度：约15°C
- 描述：太阳系八大行星之一，人类的家园

### 月球
- 表面温度：-183°C到127°C
- 距离地球：约38万公里
- 描述：地球的天然卫星

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## License

MIT