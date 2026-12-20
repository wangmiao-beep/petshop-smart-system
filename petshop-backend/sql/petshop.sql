-- 宠物生活馆智能系统 建表与初始化脚本（MySQL 8.0）
-- 导入方式：mysql -u root -p < sql/petshop.sql

CREATE DATABASE IF NOT EXISTS petshop DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE petshop;

DROP TABLE IF EXISTS ai_log;
DROP TABLE IF EXISTS care_knowledge;
DROP TABLE IF EXISTS order_item;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS cart_item;
DROP TABLE IF EXISTS review;
DROP TABLE IF EXISTS service_item;
DROP TABLE IF EXISTS product;
DROP TABLE IF EXISTS pet;
DROP TABLE IF EXISTS category;
DROP TABLE IF EXISTS pet_user;

CREATE TABLE pet_user (
  id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID',
  client_id VARCHAR(64) NOT NULL UNIQUE COMMENT '小程序客户端标识',
  nickname VARCHAR(50) DEFAULT '宠友' COMMENT '昵称',
  avatar VARCHAR(255) DEFAULT '' COMMENT '头像',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

CREATE TABLE category (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL COMMENT '分类名称',
  icon VARCHAR(255) DEFAULT '' COMMENT '图标资源',
  pet_type VARCHAR(20) NOT NULL DEFAULT 'ALL' COMMENT 'ALL/CAT/DOG',
  sort INT NOT NULL DEFAULT 0,
  remark VARCHAR(100) DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商品与服务分类';

CREATE TABLE pet (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  owner_id BIGINT NOT NULL COMMENT '所属用户',
  name VARCHAR(50) NOT NULL COMMENT '宠物昵称',
  breed VARCHAR(50) NOT NULL COMMENT '品种',
  pet_type VARCHAR(20) NOT NULL COMMENT 'CAT/DOG/OTHER',
  age_months INT NOT NULL DEFAULT 0 COMMENT '月龄',
  gender VARCHAR(10) DEFAULT '未知',
  coat VARCHAR(20) DEFAULT '短毛' COMMENT '短毛/长毛/卷毛',
  weight_kg DECIMAL(5,2) DEFAULT 0.00,
  avatar VARCHAR(255) DEFAULT '',
  notes VARCHAR(255) DEFAULT '',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='宠物档案';

CREATE TABLE service_item (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  category_id BIGINT NOT NULL,
  name VARCHAR(80) NOT NULL,
  subtitle VARCHAR(120) DEFAULT '',
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2) DEFAULT 0.00,
  duration_min INT DEFAULT 60,
  image VARCHAR(255) DEFAULT '',
  pet_type VARCHAR(20) DEFAULT 'ALL',
  tags VARCHAR(120) DEFAULT '',
  sort INT DEFAULT 0,
  status TINYINT DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='洗护美容服务';

CREATE TABLE product (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  category_id BIGINT NOT NULL,
  name VARCHAR(80) NOT NULL,
  subtitle VARCHAR(120) DEFAULT '',
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2) DEFAULT 0.00,
  image VARCHAR(255) DEFAULT '',
  pet_type VARCHAR(20) DEFAULT 'ALL',
  tags VARCHAR(120) DEFAULT '',
  stock INT DEFAULT 0,
  sales INT DEFAULT 0,
  sort INT DEFAULT 0,
  status TINYINT DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用品商品';

CREATE TABLE cart_item (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  selected TINYINT NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='购物车';

CREATE TABLE orders (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  order_no VARCHAR(40) NOT NULL UNIQUE,
  user_id BIGINT NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT '待服务',
  receiver VARCHAR(50) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address VARCHAR(255) DEFAULT '',
  remark VARCHAR(255) DEFAULT '',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单主表';

CREATE TABLE order_item (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  order_no VARCHAR(40) NOT NULL,
  product_id BIGINT NOT NULL,
  product_name VARCHAR(80) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  quantity INT NOT NULL,
  image VARCHAR(255) DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单明细';

CREATE TABLE booking (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  order_no VARCHAR(40) NOT NULL UNIQUE,
  user_id BIGINT NOT NULL,
  service_id BIGINT NOT NULL,
  pet_id BIGINT DEFAULT 0,
  appointment_time VARCHAR(40) NOT NULL,
  receiver VARCHAR(50) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT '待确认',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='服务预约';

CREATE TABLE review (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  target_type VARCHAR(20) NOT NULL COMMENT 'SERVICE/PRODUCT',
  target_id BIGINT NOT NULL,
  user_name VARCHAR(50) NOT NULL,
  avatar VARCHAR(255) DEFAULT '',
  rating INT NOT NULL DEFAULT 5,
  content VARCHAR(255) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='评价';

CREATE TABLE care_knowledge (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  question VARCHAR(120) NOT NULL,
  keywords VARCHAR(255) NOT NULL COMMENT '逗号分隔关键词',
  answer VARCHAR(500) NOT NULL,
  related_type VARCHAR(20) DEFAULT '',
  related_id BIGINT DEFAULT 0,
  priority INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='养宠问答知识库';

CREATE TABLE ai_log (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT DEFAULT 0,
  question VARCHAR(255) NOT NULL,
  intent VARCHAR(100) DEFAULT '',
  answer VARCHAR(500) DEFAULT '',
  related_type VARCHAR(20) DEFAULT '',
  related_id BIGINT DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='智能问答与推荐记录';

INSERT INTO pet_user (id, client_id, nickname) VALUES
 (1,'demo-client-001','小满'),(2,'demo-client-002','团子');

INSERT INTO category (id,name,icon,pet_type,sort,remark) VALUES
 (1,'洗护服务','', 'ALL',1,'洗澡、护毛、SPA'),
 (2,'猫咪美容','', 'CAT',2,'猫咪专属造型'),
 (3,'狗狗造型','', 'DOG',3,'狗狗修剪造型'),
 (4,'清洁用品','', 'ALL',4,'洗护清洁'),
 (5,'玩具零食','', 'ALL',5,'玩具与零食'),
 (6,'出行用品','', 'ALL',6,'牵引与出行');

INSERT INTO pet (id,owner_id,name,breed,pet_type,age_months,gender,coat,weight_kg,avatar,notes) VALUES
 (1,1,'奶糖','英国短毛猫','CAT',18,'妹妹','短毛',4.20,'/assets/cat_sticker_light.png','性格温顺，喜欢梳毛'),
 (2,1,'可乐','柯基','DOG',24,'弟弟','短毛',11.50,'/assets/corgi_sticker.png','活泼好动，毛发掉得多'),
 (3,2,'布丁','金毛','DOG',6,'弟弟','长毛',9.80,'/assets/dog_sticker.png','幼犬，皮肤敏感');

INSERT INTO service_item (id,category_id,name,subtitle,price,original_price,duration_min,image,pet_type,tags,sort,status) VALUES
 (1,1,'基础洗浴','温和洗护 + 吹干梳理',68,88,60,'/assets/photo_2.png','ALL','洗护,基础,清洁',1,1),
 (2,1,'深层护毛','去浮毛 + 护毛素滋养',98,128,80,'/assets/photo_3.png','ALL','长毛,护毛,去浮毛',2,1),
 (3,2,'猫咪精致洗护','低应激洗护 + 耳道清洁',118,158,90,'/assets/photo_1.png','CAT','猫咪,洗护,低应激',3,1),
 (4,2,'猫咪指甲护理','修剪指甲 + 脚底毛',38,58,30,'/assets/photo_3.png','CAT','猫咪,指甲,护理',4,1),
 (5,3,'狗狗造型修剪','按体型修剪 + 造型设计',128,168,100,'/assets/photo_5.png','DOG','狗狗,造型,修剪',5,1),
 (6,3,'幼犬首次洗护','温和配方 + 适应训练',78,98,60,'/assets/photo_2.png','DOG','幼犬,洗护,温和',6,1),
 (7,1,'SPA 香氛护理','香氛浴 + 按摩梳毛',158,198,110,'/assets/photo_6.png','ALL','SPA,香氛,护毛',7,1),
 (8,1,'牙齿清洁','洁牙 + 口腔检查',58,78,40,'/assets/photo_3.png','ALL','牙齿,清洁,口腔',8,1);

INSERT INTO product (id,category_id,name,subtitle,price,original_price,image,pet_type,tags,stock,sales,sort,status) VALUES
 (1,4,'温和低敏沐浴露','椰油配方，洗后不紧绷',39.90,59.00,'/assets/prod_illustration_3.png','ALL','洗护,低敏,温和',66,231,1,1),
 (2,4,'长毛护毛素','减少打结，柔顺毛发',49.90,69.00,'/assets/prod_illustration_4.png','ALL','长毛,护毛,柔顺',42,158,2,1),
 (3,4,'去浮毛梳','每日一梳，减少掉毛',29.90,39.00,'/assets/photo_3.png','ALL','去浮毛,梳子,长毛',88,412,3,1),
 (4,5,'磨牙洁齿骨','缓解换牙期不适',19.90,29.00,'/assets/bone.png','DOG','幼犬,磨牙,零食',120,356,4,1),
 (5,5,'逗猫弹力球','耐咬弹力，互动必备',15.90,25.00,'/assets/ball.png','CAT','猫咪,玩具,互动',150,289,5,1),
 (6,6,'轻便牵引绳','透气胸背，出行更稳',59.90,79.00,'/assets/prod_photo_1.png','DOG','狗狗,出行,牵引',35,124,6,1),
 (7,1,'宠物专用吹水机','低噪速干，居家洗护',169.00,229.00,'/assets/photo_6.png','ALL','吹干,洗护,低噪',18,76,7,1),
 (8,4,'猫咪专用洗脸巾','温和清洁眼周',12.90,19.90,'/assets/prod_photo_2.png','CAT','猫咪,清洁,面部',200,318,8,1);

INSERT INTO booking (id,order_no,user_id,service_id,pet_id,appointment_time,receiver,phone,status) VALUES
 (1,'BK20261218001',1,1,1,'2026-12-20 10:00','小满','13800138000','待确认');

INSERT INTO review (id,target_type,target_id,user_name,avatar,rating,content) VALUES
 (1,'SERVICE',1,'小满','/assets/pet_icon_1.png',5,'洗得很干净，吹毛也细致，猫猫没有应激。'),
 (2,'SERVICE',1,'团子','/assets/pet_icon_2.png',5,'预约方便，到店不用等，下次还会来。'),
 (3,'SERVICE',3,'阿栗','/assets/pet_icon_3.png',4,'护理很耐心，猫咪指甲剪得很好。'),
 (4,'PRODUCT',1,'小满','/assets/pet_icon_1.png',5,'洗完毛很软，味道清淡不冲。');

INSERT INTO care_knowledge (id,question,keywords,answer,related_type,related_id,priority) VALUES
 (1,'猫咪掉毛严重怎么办？','猫咪,掉毛,浮毛,长毛,梳毛','掉毛期建议每天梳毛 1 次，配合去浮毛梳与长毛护毛素；若伴随皮肤红肿请及时就医。','PRODUCT',3,10),
 (2,'幼犬可以洗澡吗？','幼犬,洗澡,洗护,皮肤','满 3 个月且完成基础疫苗后即可温和洗护，水温 38℃ 左右，洗后及时吹干。','SERVICE',6,9),
 (3,'狗狗有异味怎么处理？','狗狗,异味,清洁,洗护','先检查耳道与口腔，再使用低敏沐浴露；异味持续建议到店做基础洗浴检查。','SERVICE',1,8),
 (4,'猫咪指甲多久剪一次？','猫咪,指甲,剪指甲,护理','一般 2 至 3 周修剪一次，只剪透明尖端，避免剪到血线。','SERVICE',4,7),
 (5,'长毛猫如何减少打结？','长毛,打结,护毛,猫咪','梳毛从耳后顺着毛流向下，打结处不要硬扯，可搭配护毛素与深层护毛服务。','SERVICE',2,8),
 (6,'换季怎么给宠物护理？','换季,护理,掉毛,皮肤','换季注意保湿与梳毛，洗澡频率不宜过高，洗护后可做香氛护理。','SERVICE',7,6);
