# API 测试报告

| 字段 | 内容 |
|------|------|
| 测试日期 | 2026-11-30 |
| 分支 | `feature/interview-i18n-doctor-login` |
| 环境 | Windows + Docker Desktop + JDK 17 + Node |
| 执行人 | AI Coding |
| 基础地址 | `http://127.0.0.1:8080` |

## 结果总览

| 用例 | 接口 | HTTP | 结果 | 说明 |
|------|------|------|------|------|
| T1 | GET `/api/test/cors` | 200 | PASS | body 含 `qa-service-user`，CORS 文案正常 |
| T2 | GET `/api/doctors` | 200 | PASS | `success=true`，返回 5 名医生；UTF-8 校验含「张伟医生」 |
| T3 | POST `/api/auth/patient/login` 成功 | 200 | PASS | `zhaoming/123456` → `success=true`，返回患者资料 |
| T4 | POST `/api/auth/patient/login` 失败 | 200 | PASS | 错误密码 → `success=false`，`invalid username or password` |
| T5 | GET `/actuator/health` | 200 | PASS | `status=UP`，`db` 组件 UP（MySQL） |

## 详细摘录

### T1
```json
{"service":"qa-service-user","message":"CORS configuration is working!"}
```

### T2
- `success=true`
- `data.length=5`
- 中文 UTF-8 字节序列包含 `E5BCA0E4BC9FE58CBBE7949F`（张伟医生）

### T3
```json
{"success":true,"message":"OK","data":{"id":"patient001","username":"zhaoming",...}}
```

### T4
```json
{"success":false,"message":"invalid username or password","data":null}
```

### T5
```json
{"status":"UP","components":{"db":{"status":"UP","details":{"database":"MySQL"}}}}
```

## 关联基础设施

| 组件 | 状态 |
|------|------|
| MySQL (`qa-mysql:3306`) | healthy |
| phpMyAdmin (`:8081`) | HTTP 200 |
| 前端 Vite (`:5173`) | HTTP 200 |
| 后端 (`:8080`) | HTTP 200 |

## 结论

API_TEST.md 中 T1~T5 **全部通过**。首页中英文切换为前端能力，需在页面演示中验收。
