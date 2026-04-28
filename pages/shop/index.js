const mock = require("../../utils/mock")

Page({
  data: {
    categories: ["推荐", "主材", "家具", "智能", "五金"],
    active: 0,
    packages: mock.packages,
    goods: mock.goods
  },

  changeCategory(e) {
    this.setData({ active: Number(e.currentTarget.dataset.index) })
  },

  openGoods(e) {
    wx.navigateTo({ url: `/pages/shop-detail/index?id=${e.currentTarget.dataset.id}` })
  },

  buyPackage(e) {
    wx.showToast({ title: "已加入意向", icon: "success" })
    console.log("套餐意向", e.currentTarget.dataset.id)
  }
})
