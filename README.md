# Blog Backend

基于 NestJS 构建的博客文章管理后端服务，提供文章的创建、查询、更新和删除接口。项目使用 TypeORM 连接 PostgreSQL，并通过 Swagger 暴露接口文档。

## 技术栈

- NestJS 11
- TypeScript
- TypeORM
- PostgreSQL
- Swagger / OpenAPI
- class-validator
- Jest

## 功能说明

- 文章管理：支持新增文章、获取文章列表、按 ID 查询文章、更新文章和删除文章。
- 数据校验：全局启用 `ValidationPipe`，会过滤 DTO 未定义字段，并拒绝额外字段。
- 类型转换：请求参数会通过全局管道自动转换为目标类型。
- 接口文档：启动服务后可通过 Swagger 页面查看 API 文档。
- 数据持久化：文章数据保存到 PostgreSQL，实体由 TypeORM 管理。

## 环境变量

项目会从 `.env` 读取数据库配置：

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=blog
```

当前 TypeORM 配置中启用了 `synchronize: true`，适合开发阶段自动同步表结构。生产环境建议改为 `false` 并使用迁移管理数据库结构。

## 安装与启动

```bash
yarn install
```

开发模式：

```bash
yarn run start:dev
```

普通启动：

```bash
yarn run start
```

生产模式：

```bash
yarn run build
yarn run start:prod
```

服务默认监听端口为 `3000`，也可以通过 `PORT` 环境变量指定端口。

## API 文档

启动服务后访问：

```text
http://localhost:3000/api/docs
```

应用设置了全局接口前缀 `api`，所有业务接口都以 `/api` 开头。

## 文章接口

| 方法     | 路径                | 说明                             |
| -------- | ------------------- | -------------------------------- |
| `POST`   | `/api/articles`     | 创建文章                         |
| `GET`    | `/api/articles`     | 获取文章列表，按创建时间倒序返回 |
| `GET`    | `/api/articles/:id` | 根据 ID 查询文章                 |
| `PATCH`  | `/api/articles/:id` | 更新文章                         |
| `DELETE` | `/api/articles/:id` | 删除文章，成功后返回 `204`       |

### 创建文章请求体

```json
{
  "title": "文章标题",
  "content": "文章内容",
  "author": "作者"
}
```

字段校验规则：

- `title`：必填，字符串，最大长度 100。
- `content`：必填，字符串。
- `author`：必填，字符串，最大长度 50。

### 文章数据结构

```json
{
  "id": 1,
  "title": "文章标题",
  "content": "文章内容",
  "author": "作者",
  "createdAt": "2026-05-22T00:00:00.000Z",
  "updatedAt": "2026-05-22T00:00:00.000Z"
}
```

## 项目结构

```text
src
├── main.ts
├── app.module.ts
└── article
    ├── article.controller.ts
    ├── article.service.ts
    ├── article.module.ts
    ├── dto
    │   ├── create-article.dto.ts
    │   └── update-article.dto.ts
    └── entities
        └── article.entity.ts
```

## 测试与代码质量

```bash
# 单元测试
yarn run test

# e2e 测试
yarn run test:e2e

# 测试覆盖率
yarn run test:cov

# ESLint 修复
yarn run lint

# Prettier 格式化
yarn run format
```

当前测试文件仍保留了部分初始化模板写法，`ArticleService` 相关测试需要补充 `ArticleRepository` mock 后才能正常通过。

## License

本项目使用 MIT License，详见 [LICENSE](./LICENSE)。
