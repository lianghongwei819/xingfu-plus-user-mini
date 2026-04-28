const banners = [
  { title: "春季焕新家", desc: "设计、主材、施工一站式服务", badge: "限时活动" },
  { title: "安居好房配套", desc: "按楼盘户型推荐装修方案", badge: "户型适配" }
]

const quickActions = [
  { icon: "🏠", name: "户型方案", url: "/pages/renovation/index?tab=house" },
  { icon: "🎨", name: "风格鉴赏", url: "/pages/renovation/index?tab=style" },
  { icon: "🛒", name: "集采特惠", url: "/pages/shop/index?category=deal" },
  { icon: "📋", name: "我的订单", url: "/pages/orders/index" }
]

const plans = [
  {
    id: "p1",
    title: "89㎡ 现代简约三居",
    community: "安居幸福里",
    style: "现代简约",
    area: "89㎡",
    price: "8.8万起",
    tags: ["收纳增强", "两孩家庭", "高性价比"],
    desc: "适合三口之家，重点优化玄关、厨房动线和儿童房储物。"
  },
  {
    id: "p2",
    title: "112㎡ 奶油风改善型",
    community: "安居幸福里",
    style: "奶油风",
    area: "112㎡",
    price: "13.6万起",
    tags: ["改善型", "全屋定制", "高颜值"],
    desc: "强调柔和配色和全屋定制柜，适合品质改善客户。"
  },
  {
    id: "p3",
    title: "128㎡ 新中式全案",
    community: "观澜府",
    style: "新中式",
    area: "128㎡",
    price: "18.9万起",
    tags: ["全案设计", "品质主材", "父母同住"],
    desc: "兼顾会客、收纳和长辈居住舒适度，适合多代同堂。"
  }
]

const packages = [
  { id: "pkg1", name: "厨房焕新套餐", price: "12999", desc: "橱柜、台面、水槽、基础安装", tag: "爆款" },
  { id: "pkg2", name: "卫生间局改套餐", price: "8999", desc: "洁具、浴室柜、防水和基础施工", tag: "高转化" },
  { id: "pkg3", name: "全屋定制入门包", price: "19999", desc: "玄关柜、衣柜、电视柜组合", tag: "刚需" }
]

const goods = [
  { id: "g1", name: "环保乳胶漆 18L", category: "主材", price: "699", desc: "低味环保，适合儿童房与卧室", sales: 128 },
  { id: "g2", name: "智能门锁 Pro", category: "智能家居", price: "1299", desc: "指纹、密码、临时访客码", sales: 86 },
  { id: "g3", name: "客厅岩板餐桌", category: "家具", price: "2699", desc: "耐磨易清洁，适合现代风格", sales: 42 },
  { id: "g4", name: "全铜冷热龙头", category: "五金", price: "299", desc: "厨房和卫生间通用", sales: 230 }
]

const orders = [
  { id: "o1", title: "89㎡ 现代简约三居预约量房", status: "待上门", time: "明日 10:00", amount: "0" },
  { id: "o2", title: "厨房焕新套餐", status: "方案确认中", time: "2026-04-26", amount: "12999" },
  { id: "o3", title: "智能门锁 Pro", status: "待安装", time: "2026-04-24", amount: "1299" }
]

module.exports = {
  banners,
  quickActions,
  plans,
  packages,
  goods,
  orders
}
