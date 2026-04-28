const mock = require("../../utils/mock")

Page({
  data: {
    plan: null
  },

  onLoad(query) {
    const plan = mock.plans.find((item) => item.id === query.id) || mock.plans[0]
    this.setData({ plan })
  },

  book() {
    wx.showModal({
      title: "预约成功",
      content: "设计顾问将在 24 小时内联系您确认量房时间。",
      showCancel: false
    })
  }
})
