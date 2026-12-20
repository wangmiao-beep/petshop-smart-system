# 宠物生活馆智能系统 — 代码说明文档

> 课程：《智能系统开发》期末大作业　|　开发模式：**轨道 B（AI 辅助开发）**
> 作品定位：宠物洗护美容门店小程序 + 智能养宠顾问

## 1. 基本信息与开发模式申报

| 项目 | 内容 |
| --- | --- |
| 姓名 | 王淼 |
| 学号 | 【待填：学号】 |
| 作品名称 | 宠物生活馆智能系统 |
| 开发模式 | 轨道 B（AI 辅助开发），前端经人工逐页打磨，无 AI 模板通病 |
| Git 仓库地址 | 【待填：公开 Gitee / GitHub 仓库地址】 |
| 提交包命名 | 学号_姓名_宠物生活馆智能系统_轨道B.zip |

## 2. 系统概述与创意亮点

系统面向宠物洗护美容门店的真实业务：用户在小程序内查看服务项目、预约到店、管理宠物档案、购买洗护用品并结算；服务端基于宠物档案、历史订单和商品标签给出个性化推荐，并提供结合宠物档案的养宠问答。

智能特性不是孤立的聊天窗口，而是嵌在业务流程中：

- **个性化推荐**：`/api/ai/recommend` 根据宠物类型、毛发、月龄、历史购买标签和销量计算评分，并输出可解释的推荐理由；首页「为你推荐」、商品详情「推荐理由」均来自该接口。
- **智能养宠问答**：`/api/ai/consult` 基于知识库关键词检索匹配护理方案，自动结合当前宠物档案补充建议，并返回关联的真实商品/服务卡片，点击可直接预约或加购。
- **护理计划**：`/api/pets/{id}/plan` 依据月龄、毛发和宠物类型生成护理步骤，不写死结果。
- **业务闭环**：宠物档案 → 智能推荐 → 加购/预约 → 订单与预约记录，数据全部落库。

前端按参考图一比一复刻粉色系视觉：猫狗贴纸头像、圆角白卡片、胶囊按钮、双列商品网格、五项底部导航；已规避英文眉标、三栏图标堆砌、紫蓝渐变、假统计、空按钮等轨道 B 扣分红线。

## 3. 技术架构与目录结构

```
petshop-final/
├── petshop-backend/                 # Spring Boot + Spring MVC + MyBatis
│   ├── sql/petshop.sql              # MySQL 建表 + 初始化数据（唯一交付 SQL）
│   ├── src/main/java/com/petshop/
│   │   ├── controller/              # RestController：接口入口、参数校验
│   │   ├── service/                 # 业务层：推荐算法、问答检索、订单事务
│   │   ├── mapper/                  # MyBatis Mapper 接口
│   │   ├── entity/ / dto/           # 实体与入参 DTO
│   │   └── common/ / config/        # 统一返回、异常处理、CORS
│   └── src/main/resources/mapper/   # MyBatis XML 映射
├── petshop-miniprogram/             # 微信原生小程序
│   ├── pages/                       # 14 个业务页面
│   ├── components/pet-nav/          # 自定义顶部导航
│   ├── utils/api.js                 # 唯一后端接口层
│   └── assets/                      # 高清透明贴纸与商品/服务图
├── design-source/generated-originals/# 高清原稿（不打包进小程序）
└── .tools/                          # 便携 Maven 与本地依赖仓（提交时忽略）
```

后端严格使用要求中的 **Spring Boot + Spring MVC + MyBatis** 分层，未改用其他后端框架；数据库推荐 MySQL 8.0，SQL 脚本包含全部建表语句与测试数据。

## 4. 核心代码与设计说明

### 4.1 数据库关键表

| 表 | 作用 | 关键字段 |
| --- | --- | --- |
| `pet_user` | 小程序用户 | client_id（客户端唯一标识） |
| `pet` | 宠物档案 | pet_type、age_months、coat、owner_id |
| `service_item` / `product` | 服务与商品 | tags（推荐算法输入）、price、stock、sales |
| `cart_item` / `orders` / `order_item` | 购物车与订单事务 | selected、order_no、total_amount |
| `booking` | 服务预约 | service_id、pet_id、appointment_time |
| `care_knowledge` / `ai_log` | 问答知识库与调用日志 | keywords、related_type、related_id |

### 4.2 后端请求链路

`Controller（@Valid 校验 + 统一 Result）→ Service（事务与业务规则）→ Mapper 接口 → Mapper XML（参数使用 #{} 防注入）→ MySQL`。

- `OrderService.create()` 使用 `@Transactional`：校验勾选商品与库存 → 计算总额 → 写订单主表与明细 → 扣减库存 → 清理已结算购物车。
- `AiService.recommend()`：宠物类型匹配 +24，毛发标签匹配 +22，幼宠标签 +18，历史购买标签 +12，销量 +8，按分数排序输出推荐理由。
- `AiService.consult()`：关键词命中数 ×10 + 知识条目优先级排序，命中后拼接宠物档案补充建议，日志写入 `ai_log`。
- `GlobalExceptionHandler` 统一处理参数校验、业务异常和服务异常，前端统一展示错误信息。

### 4.3 前端核心逻辑

- `utils/api.js` 统一封装 `wx.request`，注入 `X-Client-Id`/`X-User-Id`，所有展示数据来自后端；无写死统计与假数据。
- 页面状态统一为 loading / empty / error / ready 四态，错误态可重试；表单（宠物档案、预约、结算）均做前端校验并由后端二次校验。
- 自定义 `pet-nav` 组件适配状态栏高度，页面采用 `rpx` 适配；贴纸为透明 PNG，商品/服务图为 2K 生成后压缩的高清图。

## 5. 环境配置与运行指南

| 环境 | 版本 |
| --- | --- |
| JDK | 17（Temurin 17.0.17 已验证） |
| Maven | 3.9.9（项目 `.tools` 内附便携版，无需全局安装） |
| MySQL | 8.0（推荐） |
| Node.js | 18+（仅用于小程序依赖） |
| 微信开发者工具 | 可选，用于真机预览与调试 |

1. **导入数据库**：`mysql -u root -p < petshop-backend/sql/petshop.sql`，脚本会创建 `petshop` 库并写入初始化数据。
2. **修改配置**：编辑 `petshop-backend/src/main/resources/application.yml` 中 `spring.datasource.username / password`，与本机 MySQL 一致。
3. **启动后端**：
   ```bash
   .tools/apache-maven-3.9.9/bin/mvn -DskipTests \
     -Dmaven.repo.local=.tools/m2repo \
     -f petshop-backend/pom.xml spring-boot:run
   ```
   启动后访问 `http://localhost:8080/api/health` 应返回 `"status":"UP"`。
4. **本地无 MySQL 时的验证模式**（仅供开发验证，交付仍用 MySQL）：
   ```bash
   .tools/apache-maven-3.9.9/bin/mvn -DskipTests \
     -Dspring.profiles.active=h2 \
     -Dmaven.repo.local=.tools/m2repo \
     -f petshop-backend/pom.xml spring-boot:run
   ```
5. **小程序预览**：用微信开发者工具打开 `petshop-miniprogram`；真机调试时在 `app.js` 把 `apiBase` 改为电脑局域网 IP，并在开发者工具中勾选「不校验合法域名」。WorkBuddy 应用卡预览默认连接 `http://127.0.0.1:8080/api`。
6. **前端依赖**：`cd petshop-miniprogram && npm install`（发布流程会自动构建；提交压缩包时删除 `node_modules`）。

## 6. 相关功能截图（必含）

> 提交前请在此处插入**真实运行截图**（不要放设计原型图或拼接假图），每张配一句说明：

1. 登录/首页与推荐区截图：展示真实接口返回的推荐理由与热销用品。
2. 宠物洗护与猫咪美容页截图：展示服务列表与预约入口。
3. 宠物档案页截图：展示服务端生成的护理计划。
4. 智能顾问页截图：展示问答结果与关联商品/服务卡片。
5. 购物车与结算页截图：展示真实购物车、总额与订单提交结果。
6. 订单与预约记录页截图：展示落库后的订单与预约数据。
