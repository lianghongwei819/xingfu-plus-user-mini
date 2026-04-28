const mock = require("../../utils/mock")

Page({
  data: {
    goods: null
  },

  onLoad(query) {
    const goods = mock.goods.find((item) => item.id === query.id) || mock.goods[0]
    this.setData({ goods })
  },

  addCart() {
    wx.showToast({ title: "已加入购物车", icon: "success" })
  },

  buy() {
    wx.showModal({
      title: "提交成功",
      content: "已生成购买意向，客服会联系确认配送和安装。",
      showCancel: false
    })
  }
})
