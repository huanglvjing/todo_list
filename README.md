# TODO_CYBER - 任务管理

一个轻量级的个人任务管理工具，帮助你快速记录待办事项，通过优先级和分类避免遗忘重要任务。

## 快速开始

### 环境要求

- Node.js 18+
- Bun 1.3+
- MySQL 8.0+

### 安装步骤
克隆项目
git clone https://github.com/huanglvjing/todo_list.git
安装依赖
bun install

配置数据库(可以用我的云数据库)
cp .env.example .env
编辑 .env 文件，填入你的 MySQL 连接信息

初始化数据库
npx prisma db push
bun run db:seed

启动开发服务器
bun run dev
打开浏览器访问 `http://localhost:3000`

环境变量说明

envDATABASE_URL="mysql://用户名:密码@localhost:3306/todo_app

## 主要功能

- 任务增删改查
- 软删除 + 5秒撤销
- 任务分类（工作/学习/生活/其他）
- 优先级管理（高/中/低）
- 截止日期设置
- 搜索和筛选
- 一键清空已完成任务

## 技术栈

- **框架**: Next.js 15 + TypeScript
- **API**: tRPC (类型安全的 API 调用)
- **数据库**: MySQL + Prisma ORM
- **样式**: Tailwind CSS + shadcn/ui
- **运行时**: Bun
