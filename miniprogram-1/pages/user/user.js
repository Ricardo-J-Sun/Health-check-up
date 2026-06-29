const{get,post}=require('../../untils/request')
Page({
  data: {
    userInfo: {
      avatarUrl: '',
      username: '张三',
      phone: '138****8888',
      memberLevel: '黄金会员'
    },
    orderStats: {
      pending: 2,
      confirmed: 1,
      completed: 5,
      cancelled: 0
    }
  },
  async loadUser(){
    try{
      const res=await get('/user/getone')
      this.setData({userInfo:res.content})
    }catch{}
  },
  //加载订单信息
  async _initorder(){
    try{
      const res=await get("/healthOrder/initOrder")
      console.log(res)
      this.setData({
        'orderStats.pending':res.content.pending,
        'orderStats.confirmed':res.content.confirmed,
        'orderStats.completed':res.content.completed
      })
      console.log(res.content.completed)
    }catch{
      wx.showToast({
        title:'订单信息加载失败',
        icon:'error'
      })
    }
  },

  onLoad: function () {
    // 获取系统信息，计算状态栏高度
    this.loadUser()
    this._initorder()
    var sysInfo = wx.getSystemInfoSync();
    this.setData({ statusBarHeight: sysInfo.statusBarHeight });
  },

  onEditProfile: function () {
    wx.navigateTo({ url: '/pages/edit-profile/edit-profile?username=' +this.data.userInfo.username+'&phone='+this.data.userInfo.phone});
  },

  onOrderTap: function (e) {
    var status = e.currentTarget.dataset.status;
    wx.navigateTo({ url: '/pages/order/order?status=' + status });
  },

  onMenuTap: function (e) {
    var url = e.currentTarget.dataset.url;
    if (url) {
      wx.navigateTo({ url: url });
    }
  }
});