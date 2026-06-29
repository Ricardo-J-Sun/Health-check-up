const { get } = require('../../untils/request');

Page({
  data: {
    order: {},
    statusIcon: 'info-o',
    statusDesc: ''
  },

  onLoad: function () {
    var order = wx.getStorageSync('currentOrder');
    if (order) {
      this._loadDetail(order.id);
      this._initPage(order);
    } else {
      wx.showToast({ title: '订单数据不存在', icon: 'none' });
    }
  },

  _initPage: function (order) {
    var iconMap = {
      0: 'clock-o',
      1: 'passed',
      2: 'checked',
      3: 'close'
    };
    var descMap = {
      0: '请尽快完成支付，以免订单自动取消',
      1: '请按时前往医院体检',
      2: '体检已完成，可查看报告',
      3: '订单已取消'
    };
    this.setData({
      order: order,
      statusIcon: iconMap[order.status] || 'info-o',
      statusDesc: descMap[order.status] || ''
    });
  },

  async _loadDetail(id) {
    try {
      var res = await get('/appointment/getDetail', { id: id });
      var data = res.content;
      this.setData({
        'order.userName': data.userName || '',
        'order.gender': data.gender,
        'order.age': data.age,
        'order.idCard': data.idCard || '',
        'order.createDate':data.appointDate,
        'order.createTime':data.appointTime
      });
      
    } catch (err) {
      wx.showToast({ title: '加载失败', icon: 'none' });
    }
  },

  onBack: function () {
    wx.navigateBack();
  },

  onPay: function () {
    var order = this.data.order;
    wx.navigateTo({
      url: '/pages/pay/pay?orderId=' + encodeURIComponent(order.orderNo)
        + '&packageName=' + encodeURIComponent(order.packageName)
        + '&hospital=' + encodeURIComponent(order.hospital)
        + '&price=' + order.price
        + '&appointmentDate=' + encodeURIComponent(order.appointmentDate)
    });
  },

  onReorder: function () {
    wx.navigateBack();
  }
});