# 本过程使用的全部提示词（prompts）

## P1. 项目理解与分支
```text
请基于 https://github.com/tbq-tangbaoqing/qa-live-healthcare-interview
在特性分支 feature/interview-i18n-doctor-login 上完成面试需求：
1) 首页中英文切换（locales 放 web/qa-web/src/locales，只处理首页）
2) 医生数据改 MySQL：docker-compose（mysql+phpmyadmin），qa-service-user 提供医生列表 API，前后端联调
3) 问诊用户用户名密码登录：先写 PRD 模板，再写本特性 PRD，再按 PRD 拆分实现
并补齐 docs：PRD 模板、PRD、设计文档、API_TEST.md、测试报告、prompts.md
```

## P2. 首页 i18n
```text
给 Home.vue 增加右上角语言下拉（中文/English），资源文件放到 web/qa-web/src/locales，
切换后首页文案动态变化，其他页面不强制改造。
```

## P3. 医生 MySQL + API
```text
创建 docker-compose.yml 启动 MySQL 与 phpMyAdmin；
把 doctor-user-list.json 的数据导入 init.sql；
在 qa-service-user 增加 GET /api/doctors；
Doctors.vue 改为请求该 API 并完成联调。
```

## P4. 登录 PRD 与实现
```text
先在 /docs 编写规范 PRD 模板；
再按模板生成「问诊用户用户名密码登录」PRD（含拆分步骤）；
然后按拆分步骤实现后端登录 API 与前端登录表单。
```

## P5. curl 测试与报告
```text
请依据 /docs/API_TEST.md 中的 T1~T5 curl 用例，在本机执行测试。
将每次请求的 HTTP 状态码、关键响应字段、通过/失败结论写入 /docs/API_TEST_REPORT.md。
若某条失败，记录错误输出并给出可能原因。
```

## P6. 交付
```text
提交特性分支并创建指向 main 的 PR；列出演示视频需要覆盖的验收点。
```

## P7. 首页医生卡片随语言切换
```text
首页切换到 English 时，开放诊室里的医生姓名/职称/科室/经验/擅长标签也要同步显示英文。
只改首页：在 web/qa-web/src/locales 增加医生英文字典，按 doctor.id 映射；中文仍用 MySQL/API 原文。
```
