# 设计文档：医生数据 MySQL 化

## 目标
将前端 `doctor-user-list.json` 的医生数据迁移到 MySQL，由 `qa-service-user` 提供列表 API，前端医生页联调展示。

## 架构
```
Browser (Doctors.vue)
   │  GET /api/doctors
   ▼
qa-service-user (Spring Boot :8080)
   │  JPA
   ▼
MySQL 8 (:3306)  ← phpMyAdmin (:8081)
```

## 组件
1. `docker-compose.yml`：MySQL + phpMyAdmin
2. `init.sql`：建库建表并注入 5 名医生
3. `DoctorController`：`GET /api/doctors`
4. 前端 `fetchDoctors()`：替换本地 json 作为医生页主数据源

## API
`GET /api/doctors` → `{ success, message, data: Doctor[] }`

Doctor 字段与前端原结构对齐：`id/username/name/title/department/avatar/experience/specialties/isActive`

## 联调说明
1. `docker compose up -d`
2. 启动 `qa-service-user`
3. 前端 `npm run dev`，打开 `/doctors`
