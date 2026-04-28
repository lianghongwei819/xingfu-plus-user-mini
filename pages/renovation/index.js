const mock = require("../../utils/mock")

Page({
  data: {
    tabs: ["户型方案", "风格鉴赏", "全景样板", "预约服务"],
    active: 0,
    plans: mock.plans
  },

  changeTab(e) {
    this.setData({ active: Number(e.currentTarget.dataset.index) })
  },

  openPlan(e) {
    wx.navigateTo({ url: `/pages/renovation-detail/index?id=${e.currentTarget.dataset.id}` })
  },

  book(e) {
    const title = e.currentTarget.dataset.title || "装修服务"
    wx.showToast({ title: "已提交预约", icon: "success" })
    console.log("预约服务", title)
  }
})
