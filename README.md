# AG.jewel Personal Site

一个面向游戏 Mod 创作者 AG.jewel 的响应式个人主页，用于展示创意工坊作品、开发记录与社区入口。

## 结构

```text
blog/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── pages/
    └── friends.html
```

## 本地预览

直接打开 `index.html`，或使用任意静态文件服务器：

```bash
npx http-server . -a 127.0.0.1 -p 4176 -c-1
```

然后访问 `http://127.0.0.1:4176/`。

## 内容修改

- 主页内容：`index.html`
- 全站样式：`css/style.css`
- 导航、滚动与动效：`js/main.js`
- 友链页面：`pages/friends.html`
