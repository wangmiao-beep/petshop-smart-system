// 本地演示数据：与后端 /api 返回结构一致，仅在网络不可用时降级使用。
// 数据来源：后端 H2 实例真实接口导出，保证字段结构与线上一致。
const DATA = {
  "categories": [
    {
      "id": 1,
      "name": "洗护服务",
      "icon": "",
      "petType": "ALL",
      "sort": 1,
      "remark": "洗澡、护毛、SPA"
    },
    {
      "id": 2,
      "name": "猫咪美容",
      "icon": "",
      "petType": "CAT",
      "sort": 2,
      "remark": "猫咪专属造型"
    },
    {
      "id": 3,
      "name": "狗狗造型",
      "icon": "",
      "petType": "DOG",
      "sort": 3,
      "remark": "狗狗修剪造型"
    },
    {
      "id": 4,
      "name": "清洁用品",
      "icon": "",
      "petType": "ALL",
      "sort": 4,
      "remark": "洗护清洁"
    },
    {
      "id": 5,
      "name": "玩具零食",
      "icon": "",
      "petType": "ALL",
      "sort": 5,
      "remark": "玩具与零食"
    },
    {
      "id": 6,
      "name": "出行用品",
      "icon": "",
      "petType": "ALL",
      "sort": 6,
      "remark": "牵引与出行"
    }
  ],
  "services": [
    {
      "id": 1,
      "categoryId": 1,
      "name": "基础洗浴",
      "subtitle": "温和洗护 + 吹干梳理",
      "price": 68.0,
      "originalPrice": 88.0,
      "durationMin": 60,
      "image": "/assets/photo_2.png",
      "petType": "ALL",
      "tags": "洗护,基础,清洁",
      "sort": 1,
      "status": 1
    },
    {
      "id": 2,
      "categoryId": 1,
      "name": "深层护毛",
      "subtitle": "去浮毛 + 护毛素滋养",
      "price": 98.0,
      "originalPrice": 128.0,
      "durationMin": 80,
      "image": "/assets/photo_3.png",
      "petType": "ALL",
      "tags": "长毛,护毛,去浮毛",
      "sort": 2,
      "status": 1
    },
    {
      "id": 3,
      "categoryId": 2,
      "name": "猫咪精致洗护",
      "subtitle": "低应激洗护 + 耳道清洁",
      "price": 118.0,
      "originalPrice": 158.0,
      "durationMin": 90,
      "image": "/assets/photo_1.png",
      "petType": "CAT",
      "tags": "猫咪,洗护,低应激",
      "sort": 3,
      "status": 1
    },
    {
      "id": 4,
      "categoryId": 2,
      "name": "猫咪指甲护理",
      "subtitle": "修剪指甲 + 脚底毛",
      "price": 38.0,
      "originalPrice": 58.0,
      "durationMin": 30,
      "image": "/assets/photo_3.png",
      "petType": "CAT",
      "tags": "猫咪,指甲,护理",
      "sort": 4,
      "status": 1
    },
    {
      "id": 5,
      "categoryId": 3,
      "name": "狗狗造型修剪",
      "subtitle": "按体型修剪 + 造型设计",
      "price": 128.0,
      "originalPrice": 168.0,
      "durationMin": 100,
      "image": "/assets/photo_5.png",
      "petType": "DOG",
      "tags": "狗狗,造型,修剪",
      "sort": 5,
      "status": 1
    },
    {
      "id": 6,
      "categoryId": 3,
      "name": "幼犬首次洗护",
      "subtitle": "温和配方 + 适应训练",
      "price": 78.0,
      "originalPrice": 98.0,
      "durationMin": 60,
      "image": "/assets/photo_2.png",
      "petType": "DOG",
      "tags": "幼犬,洗护,温和",
      "sort": 6,
      "status": 1
    },
    {
      "id": 7,
      "categoryId": 1,
      "name": "SPA 香氛护理",
      "subtitle": "香氛浴 + 按摩梳毛",
      "price": 158.0,
      "originalPrice": 198.0,
      "durationMin": 110,
      "image": "/assets/photo_6.png",
      "petType": "ALL",
      "tags": "SPA,香氛,护毛",
      "sort": 7,
      "status": 1
    },
    {
      "id": 8,
      "categoryId": 1,
      "name": "牙齿清洁",
      "subtitle": "洁牙 + 口腔检查",
      "price": 58.0,
      "originalPrice": 78.0,
      "durationMin": 40,
      "image": "/assets/photo_3.png",
      "petType": "ALL",
      "tags": "牙齿,清洁,口腔",
      "sort": 8,
      "status": 1
    }
  ],
  "products": [
    {
      "id": 1,
      "categoryId": 4,
      "name": "温和低敏沐浴露",
      "subtitle": "椰油配方，洗后不紧绷",
      "price": 39.9,
      "originalPrice": 59.0,
      "image": "/assets/prod_illustration_3.png",
      "petType": "ALL",
      "tags": "洗护,低敏,温和",
      "stock": 66,
      "sales": 231,
      "sort": 1,
      "status": 1
    },
    {
      "id": 2,
      "categoryId": 4,
      "name": "长毛护毛素",
      "subtitle": "减少打结，柔顺毛发",
      "price": 49.9,
      "originalPrice": 69.0,
      "image": "/assets/prod_illustration_4.png",
      "petType": "ALL",
      "tags": "长毛,护毛,柔顺",
      "stock": 42,
      "sales": 158,
      "sort": 2,
      "status": 1
    },
    {
      "id": 3,
      "categoryId": 4,
      "name": "去浮毛梳",
      "subtitle": "每日一梳，减少掉毛",
      "price": 29.9,
      "originalPrice": 39.0,
      "image": "/assets/photo_3.png",
      "petType": "ALL",
      "tags": "去浮毛,梳子,长毛",
      "stock": 88,
      "sales": 412,
      "sort": 3,
      "status": 1
    },
    {
      "id": 4,
      "categoryId": 5,
      "name": "磨牙洁齿骨",
      "subtitle": "缓解换牙期不适",
      "price": 19.9,
      "originalPrice": 29.0,
      "image": "/assets/bone.png",
      "petType": "DOG",
      "tags": "幼犬,磨牙,零食",
      "stock": 120,
      "sales": 356,
      "sort": 4,
      "status": 1
    },
    {
      "id": 5,
      "categoryId": 5,
      "name": "逗猫弹力球",
      "subtitle": "耐咬弹力，互动必备",
      "price": 15.9,
      "originalPrice": 25.0,
      "image": "/assets/ball.png",
      "petType": "CAT",
      "tags": "猫咪,玩具,互动",
      "stock": 150,
      "sales": 289,
      "sort": 5,
      "status": 1
    },
    {
      "id": 6,
      "categoryId": 6,
      "name": "轻便牵引绳",
      "subtitle": "透气胸背，出行更稳",
      "price": 59.9,
      "originalPrice": 79.0,
      "image": "/assets/prod_photo_1.png",
      "petType": "DOG",
      "tags": "狗狗,出行,牵引",
      "stock": 35,
      "sales": 124,
      "sort": 6,
      "status": 1
    },
    {
      "id": 7,
      "categoryId": 1,
      "name": "宠物专用吹水机",
      "subtitle": "低噪速干，居家洗护",
      "price": 169.0,
      "originalPrice": 229.0,
      "image": "/assets/photo_6.png",
      "petType": "ALL",
      "tags": "吹干,洗护,低噪",
      "stock": 18,
      "sales": 76,
      "sort": 7,
      "status": 1
    },
    {
      "id": 8,
      "categoryId": 4,
      "name": "猫咪专用洗脸巾",
      "subtitle": "温和清洁眼周",
      "price": 12.9,
      "originalPrice": 19.9,
      "image": "/assets/prod_photo_2.png",
      "petType": "CAT",
      "tags": "猫咪,清洁,面部",
      "stock": 200,
      "sales": 318,
      "sort": 8,
      "status": 1
    }
  ],
  "hotQuestions": [
    "猫咪掉毛严重怎么办？",
    "幼犬可以洗澡吗？",
    "长毛猫如何减少打结？",
    "猫咪指甲多久剪一次？"
  ],
  "reviewsProduct": [
    {
      "id": 4,
      "targetType": "PRODUCT",
      "targetId": 1,
      "userName": "小满",
      "avatar": "/assets/pet_icon_1.png",
      "rating": 5,
      "content": "洗完毛很软，味道清淡不冲。",
      "createdAt": "2026-12-19T13:30:23.613757"
    }
  ],
  "reviewsService": [
    {
      "id": 2,
      "targetType": "SERVICE",
      "targetId": 1,
      "userName": "团子",
      "avatar": "/assets/pet_icon_2.png",
      "rating": 5,
      "content": "预约方便，到店不用等，下次还会来。",
      "createdAt": "2026-12-19T13:30:23.613757"
    },
    {
      "id": 1,
      "targetType": "SERVICE",
      "targetId": 1,
      "userName": "小满",
      "avatar": "/assets/pet_icon_1.png",
      "rating": 5,
      "content": "洗得很干净，吹毛也细致，猫猫没有应激。",
      "createdAt": "2026-12-19T13:30:23.613757"
    }
  ],
  "recommend": [
    {
      "type": "PRODUCT",
      "id": 3,
      "name": "去浮毛梳",
      "subtitle": "每日一梳，减少掉毛",
      "price": 29.9,
      "image": "/assets/photo_3.png",
      "score": 8,
      "reason": "近期选购较多"
    },
    {
      "type": "PRODUCT",
      "id": 4,
      "name": "磨牙洁齿骨",
      "subtitle": "缓解换牙期不适",
      "price": 19.9,
      "image": "/assets/bone.png",
      "score": 8,
      "reason": "近期选购较多"
    },
    {
      "type": "PRODUCT",
      "id": 8,
      "name": "猫咪专用洗脸巾",
      "subtitle": "温和清洁眼周",
      "price": 12.9,
      "image": "/assets/prod_photo_2.png",
      "score": 8,
      "reason": "近期选购较多"
    },
    {
      "type": "PRODUCT",
      "id": 5,
      "name": "逗猫弹力球",
      "subtitle": "耐咬弹力，互动必备",
      "price": 15.9,
      "image": "/assets/ball.png",
      "score": 8,
      "reason": "近期选购较多"
    },
    {
      "type": "PRODUCT",
      "id": 1,
      "name": "温和低敏沐浴露",
      "subtitle": "椰油配方，洗后不紧绷",
      "price": 39.9,
      "image": "/assets/prod_illustration_3.png",
      "score": 8,
      "reason": "近期选购较多"
    },
    {
      "type": "PRODUCT",
      "id": 7,
      "name": "宠物专用吹水机",
      "subtitle": "低噪速干，居家洗护",
      "price": 169.0,
      "image": "/assets/photo_6.png",
      "score": 3,
      "reason": "库存较少"
    }
  ],
  "consult": {
    "answer": "掉毛期建议每天梳毛 1 次，配合去浮毛梳与长毛护毛素；若伴随皮肤红肿请及时就医。",
    "matched": [
      "猫咪",
      "掉毛",
      "猫咪",
      "猫咪",
      "掉毛"
    ],
    "related": {
      "type": "PRODUCT",
      "id": 3,
      "name": "去浮毛梳",
      "subtitle": "每日一梳，减少掉毛",
      "price": 29.9,
      "image": "/assets/photo_3.png"
    },
    "suggestions": [
      "猫咪掉毛严重怎么办？",
      "幼犬可以洗澡吗？",
      "长毛猫如何减少打结？",
      "猫咪指甲多久剪一次？"
    ]
  }
};

module.exports = DATA;