# 2048 游戏

一个使用纯 HTML、CSS 和 JavaScript 实现的经典 2048 游戏。

## 🎮 在线试玩

直接在浏览器中打开 `index.html` 即可开始游戏！

## ✨ 特性

- 🎯 经典 2048 游戏玩法
- 📱 支持移动端触摸操作
- ⌨️ 支持键盘方向键和 WASD 控制
- 💾 自动保存最高分
- ↩️ 支持撤销上一步操作
- 🎨 精美的渐变背景和动画效果

## 🕹️ 操作方式

### 桌面端
- **方向键** ↑ ↓ ← → 移动方块
- **WASD** 键也可控制移动

### 移动端
- **滑动屏幕** 进行上下左右移动

## 🚀 本地运行

```bash
# 克隆仓库
git clone https://github.com/dreams1013/2048-game.git

# 进入目录
cd 2048-game

# 用浏览器打开
open index.html
```

或者使用简单的 HTTP 服务器：

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```

然后访问 `http://localhost:8000`

## 📁 文件结构

```
2048-game/
├── index.html    # 游戏主页面
├── game.js       # 游戏逻辑
└── README.md     # 项目说明
```

## 🎯 游戏规则

1. 使用方向键移动所有方块
2. 相同数字的方块相撞时会合并（如 2+2=4）
3. 每次移动后会在空白处随机生成一个 2 或 4
4. 目标是合成 **2048** 方块！
5. 当无法移动时游戏结束

## 🏆 计分规则

- 每次合并时，新方块的值即为得分
- 例如：合并两个 8 得到 16，获得 16 分

## 🔧 技术栈

- HTML5
- CSS3 (Flexbox, Grid, Animation)
- Vanilla JavaScript (ES6+)
- LocalStorage API

## 📄 许可证

MIT License

---

Enjoy the game! 🎉