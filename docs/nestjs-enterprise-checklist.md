# NestJS 企业级工程化初始化清单

这份清单按“能直接落地”为目标整理，优先覆盖团队协作、代码质量、CI、容器化和环境管理。

## 1. 最小必备项

- [x] Node 版本统一：`.nvmrc`
- [x] 包管理器约束：`packageManager` + `engines`
- [x] 编辑器规范：`.editorconfig`
- [x] 代码格式化：`.prettierrc` + `.prettierignore`
- [x] 代码检查：`eslint.config.mjs`
- [x] 提交前检查：`lint-staged` + `.husky/pre-commit`
- [x] Commit message 规范：`.commitlintrc.cjs` + `.husky/commit-msg`
- [x] 测试命令分层：`test`、`test:cov`、`test:e2e`
- [x] CI 流水线：`.github/workflows/ci.yml`
- [x] 容器化：`Dockerfile`
- [x] 本地依赖编排：`docker-compose.yml`
- [x] 环境变量样例：`.env.example`

## 2. 企业项目建议补齐项

- [ ] 数据库迁移：TypeORM migration，生产环境关闭 `synchronize`
- [ ] 环境变量校验：建议增加 `joi` 或自定义校验函数
- [ ] 健康检查：建议增加 `/health` 接口
- [ ] 日志规范：建议接入 `pino` 或 `winston`
- [ ] 安全中间件：`helmet`、`cors`、限流
- [ ] 异常与响应封装：全局 filter / interceptor
- [ ] 可观测性：Sentry、OpenTelemetry、Prometheus
- [ ] CD 流程：按公司制品库和部署平台补齐 `cd.yml`

## 3. 当前仓库的落地文件

- `package.json`
  增加了 `prepare`、`format:check`、`lint:fix`、`typecheck`、`test:ci`、`ci`
- `.editorconfig`
  统一缩进、编码和换行
- `.nvmrc`
  统一 Node 版本为 `22.13.0`
- `.prettierignore`
  忽略构建产物和无关目录
- `.commitlintrc.cjs`
  限制提交信息遵循 Conventional Commits
- `.lintstagedrc.mjs`
  对暂存区文件执行 `eslint --fix` 和 `prettier --write`
- `.husky/pre-commit`
  提交前执行 `lint-staged`
- `.husky/commit-msg`
  提交信息校验
- `.github/workflows/ci.yml`
  PR / push 时执行格式检查、lint、类型检查、单测、构建
- `.github/workflows/cd.yml.example`
  提供 Docker 镜像发布模版，默认以 GHCR 为例
- `Dockerfile`
  提供生产镜像多阶段构建模板
- `docker-compose.yml`
  提供本地 PostgreSQL 依赖
- `.env.example`
  提供最小环境变量样例

## 4. 建议接入顺序

1. 执行 `yarn install`
2. 执行 `yarn prepare`
3. 执行 `yarn format`
4. 执行 `yarn lint`
5. 执行 `yarn test`
6. 执行 `yarn build`
7. 在代码仓库中启用 GitHub Actions
8. 按部署平台改造 `.github/workflows/cd.yml.example`

## 5. 说明

- 当前 CI 模版只跑单元测试，不跑 e2e。
- 这是有意设计：当前仓库的 e2e 依赖数据库初始化，更适合在补齐测试数据库或测试容器后再接入流水线。
- 如果后续要做真正的生产发布，优先把 TypeORM 的 `synchronize: true` 改成 migration 驱动。
