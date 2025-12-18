# 全球心情监控 (Global Mood Monitor)

这是一个基于 **Next.js** 和 **Three.js** 开发的 3D 全球心情可视化网页应用。

## 🚀 如何运行项目

这些代码需要在电脑的 **终端 (Terminal)** 中运行。

### 第 1 步：打开终端
在你的 Mac 上：
1. 按下键盘上的 `Command ⌘` + `Space 空格` 键打开搜索。
2. 输入 `Terminal` 或 `终端`。
3. 点击回车打开应用。

### 第 2 步：进入项目文件夹
将以下命令复制并粘贴到终端中，然后按 **回车** 键：

```bash
cd /Users/renhongwei/.gemini/antigravity/scratch/global-mood-monitor
```

### 第 3 步：启动开发服务器
在终端中输入以下命令并按 **回车**：

```bash
npm run dev
```

看到 `Ready in ...` 字样后，说明启动成功。

### 第 4 步：在浏览器查看
打开浏览器（如 Chrome 或 Safari），访问地址：
[http://localhost:3000](http://localhost:3000)

---

## ✨ 项目功能
- **3D 地球展示**：拖拽旋转，滚轮缩放。
- **实时心情数据**：模拟全球各地的用户心情动态。
- **情感分析**：
  - 🟢 **绿色**：积极心情
  - 🔴 **红色**：消极心情
  - 🔵 **蓝色**：中性心情

## 🛠 技术栈
- **Next.js**: 网页框架
- **Three.js / React Three Fiber**: 3D 渲染引擎
- **Sentiment**: 情感分析库
