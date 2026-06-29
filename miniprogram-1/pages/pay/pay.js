const { get ,post} = require('../../untils/request');

Page({
  data: {
    orderId: '',
    packageName: '',
    hospital: '',
    price: 0,
    appointmentDate: '',
    paying: false
  },

  onLoad: function (options) {
    this.setData({
      orderId: decodeURIComponent(options.orderId || ''),
      packageName: decodeURIComponent(options.packageName || ''),
      hospital: decodeURIComponent(options.hospital || ''),
      price: options.price || 0,
      appointmentDate: options.appointmentDate || ''
    });
  },

  onCancel: function () {
    wx.navigateBack();
  },

  async onPay() {
    var that = this;
    that.setData({ paying: true });
    var orderId=that.data.orderId;
    // 模拟支付，实际项目替换为微信支付
    try{
    const res = post("/pay/mockPay",{orderId})
    wx.showToast({ title: '支付成功', icon: 'success' })
    setTimeout(function () {
      wx.redirectTo({ url: '/pages/order/order' });
    }, 1500);
    }catch{
      wx.showToast({
        title: '保存失败',
        icon:'error'
      })
      console.log('支付失败');
    }
  }
});