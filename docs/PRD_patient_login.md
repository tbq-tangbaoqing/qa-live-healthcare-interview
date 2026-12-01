# PRD：问诊用户用户名密码登录

| 字段 | 内容 |
|------|------|
| 功能名称 | 问诊用户用户名密码登录 |
| 文档版本 | v1.0 |
| 作者 | AI Coding (tbq-tangbaoqing interview) |
| 更新日期 | 2026-11-30 |
| 状态 | Approved |

## 1. 背景与目标

### 1.1 背景
当前问诊页使用「姓名 + 生日」本地校验，安全性弱且无法对接后端账号体系。面试需求要求为问诊用户提供用户名密码登录。

### 1.2 目标
- 问诊用户可通过用户名 + 密码登录
- 登录校验由 `qa-service-user` 后端完成，账号数据存 MySQL
- 登录成功后进入原有问诊流程

### 1.3 非目标
- 不做注册、找回密码、SSO、JWT 刷新
- 不做医生端登录改造（医生登录保持原逻辑）

## 2. 用户与场景

### 2.1 目标用户
- 问诊患者（Patient）

### 2.2 核心场景
1. 患者打开问诊页 → 输入用户名密码 → 登录成功 → 进入问诊门户
2. 输入错误密码 → 提示登录失败，不进入门户
3. 缺省字段提交 → 前端表单校验拦截

## 3. 功能需求

| ID | 功能点 | 优先级 | 描述 |
|----|--------|--------|------|
| F1 | 登录表单 | P0 | 问诊页展示用户名/密码表单 |
| F2 | 登录 API | P0 | `POST /api/auth/patient/login` |
| F3 | 会话态 | P0 | 登录成功写入前端 store.currentPatient |
| F4 | 登出/切换用户 | P1 | 清空当前患者 |

### 详细需求（F1/F2）
- 前置条件：MySQL 已初始化 patients 表；后端服务可用
- 主流程：前端提交 → 后端查用户并比对密码 → 返回患者信息（不含密码）
- 异常流程：用户不存在或密码错误 → `success=false`
- 验收标准：正确账号可登录；错误账号返回失败；医生列表页不受影响

## 4. 接口与数据

### 4.1 API
`POST /api/auth/patient/login`

Request:
```json
{ "username": "zhaoming", "password": "123456" }
```

Success Response:
```json
{
  "success": true,
  "message": "OK",
  "data": {
    "id": "patient001",
    "username": "zhaoming",
    "name": "赵明",
    "birthday": "1985-03-15",
    "phone": "138****1234",
    "gender": "男"
  }
}
```

Fail Response:
```json
{ "success": false, "message": "invalid username or password", "data": null }
```

### 4.2 数据模型 patients
| 字段 | 类型 | 说明 |
|------|------|------|
| id | varchar | 主键 |
| username | varchar | 唯一用户名 |
| password | varchar | 明文密码（面试演示，生产应哈希） |
| name | varchar | 显示名 |
| birthday | varchar | 生日 |
| phone | varchar | 电话 |
| gender | varchar | 性别 |

## 5. 交互与界面
- 页面：`/consultation`
- 文案：问诊用户登录 / 用户名 / 密码 / 登录
- 错误提示：invalid username or password 或网络错误

## 6. 拆分步骤（AI 开发）

1. **DB**：在 `init.sql` 增加 `patients` 表及种子账号
2. **Backend Entity/Repo/Service/Controller**：实现登录 API
3. **Frontend API client**：新增 `loginPatient`
4. **Consultation.vue**：替换姓名生日表单为用户名密码登录
5. **Store**：支持 `setCurrentPatient`
6. **联调与 curl 测试**：覆盖成功/失败路径

## 7. 测试要点
- 正确账号登录成功
- 错误密码失败
- 缺少字段失败
- 登录后可提交问题（原流程回归）

## 8. 风险与依赖
- 依赖 MySQL 与 docker-compose
- 面试场景使用明文密码，文档需标明生产需升级
