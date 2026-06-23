# qimiaodeskills

公众号文章与配套 skills 工作区迁移快照。

## 新电脑恢复

```powershell
git clone https://github.com/qmeven/qimiaodeskills.git
cd qimiaodeskills
```

如果需要运行本仓库内的脚本型 skills，进入对应 `scripts` 目录安装依赖：

```powershell
npm install --prefix .agents\skills\baoyu-format-markdown\scripts
npm install --prefix .agents\skills\baoyu-markdown-to-html\scripts
npm install --prefix .agents\skills\baoyu-post-to-wechat\scripts
npm install --prefix .agents\skills\baoyu-translate\scripts
npm install --prefix .agents\skills\baoyu-url-to-markdown\scripts
```

## 本地不随 Git 迁移的内容

`.gitignore` 会排除以下本地内容：

- `node_modules/`
- `tmp/`
- `.codex/tmp_pdf_deps/`
- `*.env` 和 `.env`

其中 `.env` 类文件可能包含 token 或本地 API 配置，新电脑上需要按需重新创建。

## 当前远端

仓库地址：https://github.com/qmeven/qimiaodeskills

注意：当前 GitHub 仓库是 public。如果里面的文章草稿、配图或资料不适合公开，请在 GitHub 上改成 private。
