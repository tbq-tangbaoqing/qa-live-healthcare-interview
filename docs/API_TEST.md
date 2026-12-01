# API 测试说明（curl）

> 指导 AI / 测试人员使用 curl 验证本面试需求涉及的全部接口，并生成测试报告。

## 0. 前置条件

1. 已启动基础设施：
   ```bash
   docker compose up -d
   ```
2. 已启动后端：
   ```bash
   cd server/qa-service-user
   ./mvnw spring-boot:run
   ```
3. 基础地址：`http://127.0.0.1:8080`

## 1. 接口清单

| 编号 | 方法 | 路径 | 对应需求 |
|------|------|------|----------|
| T1 | GET | `/api/test/cors` | 服务存活/CORS |
| T2 | GET | `/api/doctors` | 医生列表（MySQL） |
| T3 | POST | `/api/auth/patient/login` | 问诊用户登录（成功） |
| T4 | POST | `/api/auth/patient/login` | 问诊用户登录（失败） |
| T5 | GET | `/actuator/health` | 健康检查 |

> 首页中英文切换为前端能力，无独立后端接口；通过页面演示验收。

## 2. curl 命令

### T1 CORS/存活
```bash
curl -s -i http://127.0.0.1:8080/api/test/cors
```
期望：HTTP 200，body 含 `qa-service-user`

### T2 医生列表
```bash
curl -s -i http://127.0.0.1:8080/api/doctors
```
期望：HTTP 200，`success=true`，`data` 为数组且长度 >= 1

### T3 登录成功
```bash
curl -s -i -X POST http://127.0.0.1:8080/api/auth/patient/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"zhaoming\",\"password\":\"123456\"}"
```
期望：HTTP 200，`success=true`，`data.name` 为 `赵明`

### T4 登录失败
```bash
curl -s -i -X POST http://127.0.0.1:8080/api/auth/patient/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"zhaoming\",\"password\":\"wrong\"}"
```
期望：`success=false`

### T5 健康检查
```bash
curl -s -i http://127.0.0.1:8080/actuator/health
```
期望：`status` 为 `UP`

## 3. 指导 AI 生成测试报告

请按以下提示词执行：

```text
请依据 /docs/API_TEST.md 中的 T1~T5 curl 用例，在本机执行测试。
将每次请求的 HTTP 状态码、关键响应字段、通过/失败结论写入 /docs/API_TEST_REPORT.md。
若某条失败，记录错误输出并给出可能原因。
```
