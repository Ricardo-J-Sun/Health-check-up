// compoents/tab-bar/tab-bar.js
Component({
  properties: {
    // 当前页面的 tab 索引，由父页面传入
    // 首页=0, 机构=1, 预约广场=2, 套餐=3, 我的=4
    currentTab: {
      type: Number,
      value: 0
    }
  },

  data: {
    tabs: [
      { name: '首页',    icon: 'home-o',          url: '/pages/index/index' },
      { name: '套餐',    icon: 'cluster-o',       url: '/pages/package/package' },
      { name: '体检数据', icon: 'shopping-cart-o', url: '/pages/data/data' },
      { name: '预约订单',    icon: 'orders-o',        url: '/pages/order/order' },
      { name: '我的',    icon: 'contact-o',       url: '/pages/user/user' }
    ]
  },

  methods: {
    onChange: function (e) {
      var index = e.detail;

      // 点击当前页的 tab 不做任何操作
      if (this.data.currentTab === index) return;

      var url = this.data.tabs[index].url;

      // 使用 redirectTo 替换当前页面，避免页面栈无限叠加
      wx.redirectTo({
        url: url,
        fail: function () {
          wx.switchTab({ url: url });
        }
      });
    }
  }
});