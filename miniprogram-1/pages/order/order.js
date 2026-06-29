const { get } = require("../../untils/request");

// 模拟订单数据
var allOrders = [
 
];

var PAGE_SIZE = 4;

Page({
  data: {
    activeTab: 0,
    orderList: [],
    loading: false,
    noMore: false,
    refreshing: false
  },

  onLoad: function (options) {
    // 如果从其他页面传了 status 参数，直接切到对应标签
    if (options && options.status) {
      var tab = parseInt(options.status) + 1; // 0→tab1, 1→tab2...
      this.setData({ activeTab: tab > 4 ? 0 : tab });
    }
    this._initOrder();
  },

  // 根据 tab 过滤订单
  _getFiltered: function () {
    var tab = this.data.activeTab;
    if (tab === 0) return allOrders; // 全部
    var statusMap = { 1: 0, 2: 1, 3: 2, 4: 3 }; // tab→status
    var status = statusMap[tab];
    return allOrders.filter(function (o) { return o.status === status; });
  },

  // 加载一页
  _loadPage: function () {
    var that = this;
    that.setData({ orderList: [], noMore: false });
    that._fetchList(0);
  },

  _fetchList: function (page) {
    var that = this;
    that.setData({ loading: true });

    setTimeout(function () {
      var filtered = that._getFiltered();
      var start = page * PAGE_SIZE;
      var end = start + PAGE_SIZE;
      var slice = filtered.slice(start, end);

      var newList = page === 0 ? slice : that.data.orderList.concat(slice);
      var noMore = end >= filtered.length;

      that.setData({
        orderList: newList,
        loading: false,
        noMore: noMore,
        refreshing: false
      });
    }, 400);
  },

  // 切换标签
  onTabChange: function (e) {
    this.setData({ activeTab: e.detail.index });
    this._loadPage();
  },

  // 上拉加载更多
  onLoadMore: function () {
    if (this.data.loading || this.data.noMore) return;
    var page = Math.ceil(this.data.orderList.length / PAGE_SIZE);
    this._fetchList(page);
  },

  // 下拉刷新
  onRefresh: function () {
    this.setData({ refreshing: true });
    this._loadPage();
  },

  // 点击订单卡片
  onOrderTap: function (e) {
    var id = e.currentTarget.dataset.id;
    var order = null;
    for (var i = 0; i < allOrders.length; i++) {
      if (allOrders[i].id === id) {
        order = allOrders[i];
        break;
      }
    }
    if (order) {
      wx.setStorageSync('currentOrder', order);
      wx.navigateTo({ url: '/pages/order-detail/order-detail' });
    }
  },
  //加载订单
  async _initOrder(){
    try{
      const res=await get("/healthOrder/getAll")
      console.log("content:", JSON.stringify(res.content))
      var list = res.content;
if (typeof list === 'string') {
  list = JSON.parse(list);
}
if (!list || !Array.isArray(list)) {
  list = [];
}
      var statusMap = {
        0: { text: '待支付', type: 'warning', color: '#ff9800' },
        1: { text: '待体检', type: 'primary', color: '#2eb6a4' },
        2: { text: '已完成', type: 'success', color: '#2eb6a4' },
        3: { text: '已取消', type: 'default', color: '#999999' }
      };
      allOrders = list.map(function (item) {
        var s = statusMap[item.status] || statusMap[0];
        return {
          id: item.id,
          orderNo: item.orderId || '',
          packageName: item.packageName || '',
          hospital: item.hospital || '',
          image: '/pages/images/hospital1.jpg',
          appointmentDate: item.appointmentData || '',
          price: item.price || 0,
          count: 1,
          totalPrice: item.price || 0,
          status: item.status,
          statusText: s.text,
          statusType: s.type,
          statusColor: s.color
        };
      });
      console.log("allOrders:", allOrders.length);
      this._loadPage();
    }catch{
      console.log("加载失败")
    }
  },

  // 取消订单
  onCancelOrder: function (e) {
    var that = this;
    var id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '提示',
      content: '确定取消该订单吗？',
      success: function (res) {
        if (res.confirm) {
          // 实际项目调接口，这里模拟修改状态
          allOrders = allOrders.map(function (o) {
            if (o.id === id) {
              o.status = 3;
              o.statusText = '已取消';
              o.statusType = 'default';
              o.statusColor = '#999999';
            }
            return o;
          });
          that._loadPage();
          wx.showToast({ title: '已取消', icon: 'success' });
        }
      }
    });
  },

  // 去支付
  onPayOrder: function (e) {
    var id = e.currentTarget.dataset.id;
    // 从 allOrders 找到对应订单
    var order = null;
    for (var i = 0; i < allOrders.length; i++) {
      if (allOrders[i].id === id) {
        order = allOrders[i];
        break;
      }
    }
    if (order) {
      wx.navigateTo({
        url: '/pages/pay/pay?orderId=' + encodeURIComponent(order.orderNo)
          + '&packageName=' + encodeURIComponent(order.packageName)
          + '&hospital=' + encodeURIComponent(order.hospital)
          + '&price=' + order.price
          + '&appointmentDate=' + encodeURIComponent(order.appointmentDate)
      });
    }
  },

  // 再次预约
  onReorder: function (e) {
    var id = e.currentTarget.dataset.id;
    var order = allOrders.find(function (o) { return o.id === id; });
    if (order) {
      wx.navigateTo({ url: '/pages/package-detail/package-detail?id=' + order.id });
    }
  },

  // 查看报告
  onViewReport: function (e) {
    var id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/data/data?orderId=' + id });
  }
});