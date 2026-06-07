# Personal Blog

一个可直接部署的个人博客静态站，使用纯 `HTML + CSS + JavaScript` 编写，无需安装任何依赖。

## 本地预览

在当前目录执行：

```powershell
.\start-preview.ps1
```

默认会启动在 `http://127.0.0.1:4173`。

如果想换端口：

```powershell
.\start-preview.ps1 -Port 3000
```

## 内容修改

- 首页结构在 `index.html`
- 视觉样式在 `styles.css`
- 文章卡片数据与交互在 `script.js`

如果你要替换成自己的内容，最先改这几个位置：

- `index.html` 中的标题、自我介绍、联系方式
- `script.js` 里的 `posts` 数组
- `contact` 区块中的邮箱和外链

## 部署方式

这个项目是纯静态站，根目录即可直接部署。

### 一键部署到 GitHub Pages

确保 `git` 和 `gh` 已安装，并且已经运行过 `gh auth login`。然后在项目目录执行：

```powershell
.\deploy-github-pages.ps1
```

默认会创建并部署到 `JoeWindC/personal-blog`。如果想换仓库名：

```powershell
.\deploy-github-pages.ps1 -RepoName my-blog
```

### GitHub Pages

1. 新建 GitHub 仓库并上传当前目录文件
2. 把默认分支命名为 `main` 或 `master`
3. 推送后，仓库里的 `.github/workflows/deploy-pages.yml` 会自动发布到 GitHub Pages

### Vercel

1. 导入当前项目
2. Framework Preset 选择 `Other`
3. 不需要构建命令，直接部署即可

### Netlify

1. 新建站点并导入当前项目
2. Publish directory 设置为 `.`
3. 不需要 Build command

## 后续可扩展

- 增加真实文章详情页
- 增加文章归档和标签页
- 接入评论系统和 RSS
- 接入自定义域名与统计分析
