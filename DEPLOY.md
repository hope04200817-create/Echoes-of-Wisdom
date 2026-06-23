# 部署到 Vercel —— 一步步操作

## 文件说明
```
lacan-app/
├── index.html      ← 网页前端(用户看到、交互的界面)
└── api/
    └── chat.js     ← 后端代理(藏API key,安全转发请求)
```

## 第一步:注册 / 登录 Vercel
1. 打开 https://vercel.com
2. 用 GitHub 账号登录(没有 GitHub 账号就先在 github.com 注册一个,免费)

## 第二步:上传项目(最简单的方式,不需要命令行)
1. 登录后点右上角 **Add New → Project**
2. 选择 **Deploy without Git**(或类似"直接上传"的入口,不同时期界面文案可能略有不同)
3. 把整个 `lacan-app` 文件夹拖进去上传
4. 先不要点 Deploy,往下看第三步——环境变量要先设好

> 如果界面找不到"直接上传"选项,也可以用 Git 方式:把这个文件夹推到一个新的 GitHub 仓库,再在 Vercel 里 **Import** 这个仓库,效果一样,且以后改代码会自动重新部署。

## 第三步:设置环境变量(关键,保护你的 key)
1. 在项目设置页找到 **Settings → Environment Variables**
2. 添加一条:
   - Key: `ANTHROPIC_API_KEY`
   - Value: 你的 Anthropic API key(从 console.anthropic.com 复制)
3. 保存

## 第四步:部署
1. 点击 **Deploy**
2. 等 30 秒到 1 分钟,会拿到一个链接,类似:
   `https://lacan-app-xxxx.vercel.app`
3. 打开链接,试着发一条消息,确认能正常对话

## 之后想改内容怎么办?
- 如果是网页样式/文案,改 `index.html`,重新上传(或如果用了 GitHub 方式,push 后自动更新)
- 如果想换角色人格,改 `index.html` 里的 `SYSTEM_PROMPT` 变量

## 常见问题
- **打开后一直转圈/报错** → 大概率是环境变量名字打错了,必须严格是 `ANTHROPIC_API_KEY`,且要在 Vercel 设置完后重新部署一次才会生效。
- **想换成更便宜的模型** → 把 `api/chat.js` 里 `model: 'claude-sonnet-4-6'` 换成你想用的模型名。
- **担心被滥用刷爆 API 额度** → 后续可以在 `api/chat.js` 里加简单的速率限制(比如每个 IP 每分钟限制几次请求),需要的话我可以帮你加。
