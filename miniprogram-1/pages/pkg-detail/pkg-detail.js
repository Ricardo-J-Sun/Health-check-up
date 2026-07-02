const { get } = require("../../untils/request");

Page({
  data: {
    pkg: {},
    checkItems: []
  },

  onLoad: function () {
    var pkg = wx.getStorageSync('currentPkg') || {};
    this.setData({ pkg: pkg });
    this._buildCheckItems(pkg);
  },

  async _buildCheckItems(pkg) {
    // 根据套餐信息生成检查项目列表
    try {
      var res = await get('/checkItem/initPkg',{id:pkg.id});  // 改成你实际的接口路径
      var list = res.content || [];
  
      // 按分类分配图标颜色
      var categoryStyle = {
        '内科':     { icon: 'friends-o', iconBg: '#fff0f0', iconColor: '#e05050' },
        '血液检查': { icon: 'chart-trending-o', iconBg: '#fff8e8', iconColor: '#ff9800' },
        '影像检查': { icon: 'photo-o', iconBg: '#e8f4fd', iconColor: '#4a90d9' },
        '心电图':   { icon: 'chart-trending-o', iconBg: '#e8f8f0', iconColor: '#2eb6a4' },
        '尿液检查': { icon: 'balance-o', iconBg: '#f3e8fd', iconColor: '#9c27b0' }
      };
  
      var checkItems = list.map(function (item) {
        var style = categoryStyle[item.itemCategory] || { icon: 'friends-o', iconBg: '#f7f8fa', iconColor: '#999' };
        return {
          name: item.itemName,
          category: item.itemCategory || '',
          icon: style.icon,
          iconBg: style.iconBg,
          iconColor: style.iconColor
        };
      });
  
      this.setData({ checkItems: checkItems });
    } catch (err) {
      console.log('加载检查项目失败', err);
    }
  },

  onBook: function () {
    var pkg = this.data.pkg;
    wx.navigateTo({
      url: '/pages/booking/booking?id=' + pkg.id
        + '&name=' + encodeURIComponent(pkg.name)
        + '&hospital=' + encodeURIComponent(pkg.hospital)
        + '&price=' + pkg.price
    });
  }
});