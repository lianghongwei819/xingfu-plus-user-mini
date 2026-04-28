const mock = require("../../utils/mock")

Page({
  data: {
    filters: ["全部", "待上门", "确认中", "待安装", "已完成"],
    active: 0,
    orders: mock.orders
  },

  changeFilter(e) {
    this.setData({ active: Number(e.currentTarget.dataset.index) })
  }
})
