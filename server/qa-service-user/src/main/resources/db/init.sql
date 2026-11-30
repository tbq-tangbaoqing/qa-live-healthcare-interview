SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE DATABASE IF NOT EXISTS qa_healthcare DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE qa_healthcare;

CREATE TABLE IF NOT EXISTS doctors (
  id VARCHAR(64) PRIMARY KEY,
  username VARCHAR(64) NOT NULL UNIQUE,
  password VARCHAR(128) NOT NULL,
  name VARCHAR(64) NOT NULL,
  title VARCHAR(64) NOT NULL,
  department VARCHAR(64) NOT NULL,
  avatar VARCHAR(512) NOT NULL,
  experience VARCHAR(128) NOT NULL,
  specialties JSON NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS patients (
  id VARCHAR(64) PRIMARY KEY,
  username VARCHAR(64) NOT NULL UNIQUE,
  password VARCHAR(128) NOT NULL,
  name VARCHAR(64) NOT NULL,
  birthday VARCHAR(32) NOT NULL,
  phone VARCHAR(64) DEFAULT '',
  gender VARCHAR(16) DEFAULT ''
);

INSERT INTO doctors (id, username, password, name, title, department, avatar, experience, specialties, is_active) VALUES
('doc001', 'dr-zhang-wei', '123456', '张伟医生', '主任医师', '心内科',
 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400',
 '15年临床经验', JSON_ARRAY('高血压', '冠心病', '心律失常'), 1),
('doc002', 'dr-li-na', '123456', '李娜医生', '副主任医师', '儿科',
 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400',
 '10年临床经验', JSON_ARRAY('儿童感冒', '儿童发育', '疫苗接种'), 1),
('doc003', 'dr-wang-qiang', '123456', '王强医生', '主治医师', '骨科',
 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400',
 '8年临床经验', JSON_ARRAY('骨折', '关节炎', '运动损伤'), 1),
('doc004', 'dr-liu-min', '123456', '刘敏医生', '主任医师', '妇产科',
 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=400',
 '18年临床经验', JSON_ARRAY('孕期保健', '妇科炎症', '产后恢复'), 0),
('doc005', 'dr-chen-jie', '123456', '陈杰医生', '副主任医师', '消化内科',
 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400',
 '12年临床经验', JSON_ARRAY('胃炎', '肠道疾病', '肝病'), 1)
ON DUPLICATE KEY UPDATE name=VALUES(name);

INSERT INTO patients (id, username, password, name, birthday, phone, gender) VALUES
('patient001', 'zhaoming', '123456', '赵明', '1985-03-15', '138****1234', '男'),
('patient002', 'sunli', '123456', '孙丽', '1990-07-22', '139****5678', '女'),
('patient003', 'zhoujie', '123456', '周杰', '1978-11-08', '137****9012', '男'),
('patient004', 'wufang', '123456', '吴芳', '1995-05-20', '136****3456', '女'),
('patient005', 'zhenghao', '123456', '郑浩', '1988-09-12', '135****7890', '男')
ON DUPLICATE KEY UPDATE name=VALUES(name);
