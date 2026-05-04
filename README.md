# Portfolio

静态简历站点，面向 HR 与面试官阅读。

## 本地预览

不要直接使用 `file://` 打开复杂页面。

原因：
- 浏览器会把 `file://` 视为独立安全源
- 某些页面跳转、媒体预览、内嵌容器在 `file://` 下会出现跨源限制

推荐用本地 HTTP 服务预览：

```bash
cd portfolio
python3 -m http.server 4174
```

然后访问：

```text
http://127.0.0.1:4174/index.html
```

## 目录结构

```text
portfolio/
├── index.html
├── safety-assistant.html
├── case-study.html
├── safety-album.html
├── philosophy.html
├── resume.html
├── tool-*.html
├── blog-analysis.html
├── doraemon.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    └── images/
        ├── albums/
        │   ├── japanese/
        │   └── dangerous-work/
        ├── articles/
        ├── gallery/
        │   └── doraemon/
        ├── projects/
        ├── social/
        └── thumbs/
```

## 资源约定

- `thumbs/`: 首页卡片封面、工具封面、视频封面
- `projects/`: 主项目说明图
- `albums/`: 完整画册内容
- `albums-web/`: 面向网页展示的压缩版画册资源
- `gallery/`: 多图系列作品
- `articles/`: 文章内配图
- `social/`: 二维码等社交资源

## 画册说明

- `assets/images/albums/` 保留本地原始大图，不纳入 Git 仓库
- `assets/images/albums-web/` 存放用于网页展示和 GitHub 上传的压缩版图片
