# API 测试报告

| 字段 | 内容 |
|------|------|
| 测试日期 | 2026-11-30 |
| 分支 | `feature/interview-i18n-doctor-login` |
| 环境 | Windows + Docker Desktop + JDK 17 |
| 执行人 | AI Coding |

## 结果总览

| 用例 | 接口 | 结果 | 说明 |
|------|------|------|------|
| T1 | GET `/api/test/cors` | 待执行 | 依赖后端启动 |
| T2 | GET `/api/doctors` | 待执行 | 依赖 MySQL + 后端 |
| T3 | POST `/api/auth/patient/login` 成功 | 待执行 | 依赖 MySQL + 后端 |
| T4 | POST `/api/auth/patient/login` 失败 | 待执行 | 依赖 MySQL + 后端 |
| T5 | GET `/actuator/health` | 待执行 | 依赖后端启动 |

## 阻塞说明

本机执行时 Docker Desktop 进程已启动，但引擎报错：

```text
Error response from daemon: Docker Desktop is unable to start
```

因此 `docker compose up -d` 未能拉起 MySQL / phpMyAdmin，后端联调与 curl 实测暂未完成。

## 恢复步骤（请人工确认 Docker 可用后执行）

```bash
cd D:\install\projects\qa-live-healthcare-interview
docker compose up -d
cd server\qa-service-user
set JAVA_HOME=D:\install\jdk-17
.\mvnw.cmd spring-boot:run
```

然后按 `/docs/API_TEST.md` 执行 T1~T5，并把本报告更新为最终结果。

## 前端验收（无需后端也可先看）

- 首页右上角语言切换：中文 / English
- 语言资源：`web/qa-web/src/locales`
