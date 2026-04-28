const mock = require("../../utils/mock")

Page({
  data: {
    user: {},
    stats: [
      { label: "预约", value: 2 },
      { label: "订单", value: 3 },
      { label: "优惠券", value: 5 },
      { label: "收藏", value: 8 }
    ],
    menus: [
      { title: "我的订单", desc: "查看装修、商城、服务订单", url: "/pages/orders/index" },
      { title: "我的预约", desc: "量房、设计咨询、安装服务", url: "/pages/orders/index?type=booking" },
      { title: "优惠券", desc: "装修券、商城券、套餐抵扣" },
      { title: "售后服务", desc: "发起售后、查看处理进度" },
      { title: "地址管理", desc: "小区、楼栋、房号和联系方式" }
    ],
    orders: mock.orders.slice(0, 2)
  },

  onLoad() {
    const app = getApp()
    this.setData({ user: app.globalData.userInfo })
  },

  go(e) {
    const url = e.currentTarget.dataset.url
    if (url) wx.navigateTo({ url })
  }
})
