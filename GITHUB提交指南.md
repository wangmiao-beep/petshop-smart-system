# GitHub 提交操作指南（宠物生活馆智能系统）

> 作业要求：仓库**公开**（或添加授课教师为协作者），且保留**分阶段 Commit 记录**，切勿截止前一次性提交全部代码。
> 以下步骤已在 Windows + Git Bash 环境验证，命令可直接复制执行。

---

## 第 0 步：一次性配置 Git 身份（只需做一次）

把下面命令中的姓名、邮箱换成你自己的（邮箱用 GitHub 注册邮箱）：

```bash
git config --global user.name "你的姓名"
git config --global user.email "你的邮箱@example.com"
```

---

## 第 1 步：在 GitHub 网页上创建仓库

1. 打开 https://github.com → 右上角 **+** → **New repository**。
2. Repository name 填：`petshop-smart-system`（可自取，别用中文）。
3. Description 可填：`宠物生活馆智能系统 - 智能系统开发期末大作业`。
4. 选择 **Public**（公开仓库，满足作业"设为公开仓库"要求）。
5. **不要**勾选 "Add a README file" / ".gitignore" / "license"——保持空仓库。
6. 点 **Create repository**，复制页面上出现的仓库地址，形如：
   `https://github.com/你的用户名/petshop-smart-system.git`

---

## 第 2 步：本地初始化仓库并分阶段提交

在项目目录 `D:/WorkBuddyProjects/petshop-final` 打开 Git Bash，按顺序**分 5 次提交**（这是作业明确要求的过程记录）：

```bash
cd /d/WorkBuddyProjects/petshop-final

# 初始化
git init
git branch -M main

# ---- 第 1 次提交：项目骨架与说明文档 ----
git add .gitignore README.md
git commit -m "chore: 初始化项目结构与.gitignore"

# ---- 第 2 次提交：后端工程 ----
git add petshop-backend/pom.xml petshop-backend/sql petshop-backend/src
git commit -m "feat: Spring Boot+MyBatis后端分层与数据库脚本"

# ---- 第 3 次提交：小程序前端 ----
git add petshop-miniprogram/
git commit -m "feat: 微信原生小程序14个页面与业务闭环"

# ---- 第 4 次提交：实验报告文档 ----
git add "宠物生活馆智能系统_代码说明文档_轨道B.docx"
git commit -m "docs: 添加代码说明文档与功能截图占位"

# ---- 第 5 次提交：GitHub 提交指南 ----
git add GITHUB提交指南.md
git commit -m "docs: 添加GitHub提交操作指南"
```

> 如某次 `git add` 提示路径不存在，用 `git status` 查看实际文件名再调整。`.tools/`、`node_modules/`、`target/`、`design-source/` 已被 `.gitignore` 忽略，不会被提交（符合作业"删除编译产物"要求）。

---

## 第 3 步：关联远程仓库并推送

把下面地址换成你在第 1 步复制的仓库地址：

```bash
git remote add origin https://github.com/你的用户名/petshop-smart-system.git
git push -u origin main
```

首次推送会弹出 GitHub 登录授权（或要求 Personal Access Token）。按提示在浏览器完成登录即可。

---

## 第 4 步：回填文档中的 Git 地址（重要）

推送成功后，把仓库地址填进两个地方，然后**再补一次提交**：

1. `README.md` 第 14 行的「Git 仓库地址」占位符；
2. Word 文档 `宠物生活馆智能系统_代码说明文档_轨道B.docx` 封面与「一、基本信息」表格中的 Git 占位符。

```bash
git add README.md "宠物生活馆智能系统_代码说明文档_轨道B.docx"
git commit -m "docs: 回填GitHub仓库地址"
git push
```

---

## 常见问题

- **推送提示 Authentication failed**：GitHub 已不允许账号密码推送，需用 Personal Access Token（PAT）。在 GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic) 生成，勾选 `repo` 权限，把 token 当作密码输入。
- **想换用 Gitee**：作业允许 Gitee。在 gitee.com 创建公开仓库后，把第 3 步的 `origin` 地址换成 Gitee 仓库地址即可，其余步骤不变。
- **检查提交记录**：`git log --oneline` 应看到 5~6 条分阶段记录， teacher 会据此核验"分阶段提交"。
- **确认没有误传大文件**：`git ls-files` 列出的文件中不应出现 `node_modules/`、`target/`、`.tools/` 下的任何内容。
