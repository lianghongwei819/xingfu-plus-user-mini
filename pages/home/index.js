const mock = require("../../utils/mock")

Page({
  data: {
    banners: mock.banners,
    quickActions: mock.quickActions,
    plans: mock.plans.slice(0, 2),
    packages: mock.packages,
    goods: mock.goods.slice(0, 3)
  },

  go(e) {
    const url = e.currentTarget.dataset.url
    if (!url) return
    const tabPages = ["/pages/home/index", "/pages/renovation/index", "/pages/shop/index", "/pages/mine/index"]
    const target = url.split("?")[0]
    if (tabPages.includes(target)) {
      wx.switchTab({ url: target })
      return
    }
    wx.navigateTo({ url })
  },

  openPlan(e) {
    wx.navigateTo({ url: `/pages/renovation-detail/index?id=${e.currentTarget.dataset.id}` })
  },

  openGoods(e) {
    wx.navigateTo({ url: `/pages/shop-detail/index?id=${e.currentTarget.dataset.id}` })
  }
})
