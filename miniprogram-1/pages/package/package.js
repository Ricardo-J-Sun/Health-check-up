// 模拟套餐数据源
const {get,post}=require('../../untils/request')


var PAGE_SIZE = 4;

Page({
  data: {
    // 搜索
    searchValue: '',
    //套餐数据
    allPackages:[],

    // 筛选 - 体检项目
    filterItem: '',
    itemOptions: [
      { text: '全部项目', value: '' },
      { text: '入职体检', value: '入职体检' },
      { text: '公务员体检', value: '公务员体检' },
      { text: '常规体检', value: '常规体检' },
      { text: '中老年体检', value: '中老年体检' },
      { text: '高端体检', value: '高端体检' }
    ],

    // 筛选 - 医院
    filterHospital: '',
    hospitalOptions: [
      { text: '全部医院', value: '' },
      { text: '市第一人民医院体检中心', value: '市第一人民医院体检中心' },
      { text: '市第一人民医院体检中心（总院）', value: '市第一人民医院体检中心（总院）' },
      { text: '半岛医院健康体检中心', value: '半岛医院健康体检中心' }
    ],

    // 排序
    filterSort: '',
    sortOptions: [
      { text: '默认排序', value: '' },
      { text: '价格从低到高', value: 'price-asc' },
      { text: '价格从高到低', value: 'price-desc' }
    ],

    // 列表
    packageList: [],
    loading: false,
    noMore: false,
    refreshing: false
  },

  // 加载第一页
  _loadPage: function () {
    this.setData({ noMore: false });
    this._fetchList(0);
  },
  _loadData: async function (url,params) {
    var that = this;
    that.setData({ loading: true });
    try {
      var res = await get(url, params||{});
      console.log('后端返回：', res);
      var list = res.content || [];
  
      // 把嵌套结构转成扁平格式
      var packages = list.map(function (item) {
        var pkg = item.pkg || {};
        var hosp = item.hospitai || {};
  
        var tags = [];
        if (hosp.rating && hosp.rating >= 4.5) {
          tags.push(hosp.rating >= 4.8 ? '公立三甲' : '优质机构');
        }
        if (pkg.applicableCrowd) {
          tags.push(pkg.applicableCrowd);
        }
  
        return {
          id: pkg.id || 0,
          name: pkg.packageName || '',
          hospital: hosp.hospitalName || '',
          image: pkg.image || '/pages/images/hospital1.jpg',
          items: pkg.intro || '',
          price: pkg.price || 0,
          originPrice: Math.round((pkg.price || 0) * 1.4),
          tags: tags,
          category: pkg.packageType || '',
          rating: hosp.rating || 0,
          address: hosp.address || '',
          workTime: hosp.businessHours || '',
          popularity: hosp.usedCount ? String(hosp.usedCount) : '0'
        };
      });
  
      // 提取医院筛选项
      var hospitalSet = [];
      for (var i = 0; i < packages.length; i++) {
        var h = packages[i].hospital;
        if (h && hospitalSet.indexOf(h) === -1) {
          hospitalSet.push(h);
        }
      }
      var hospitalOptions = [{ text: '全部医院', value: '' }];
      for (var j = 0; j < hospitalSet.length; j++) {
        hospitalOptions.push({ text: hospitalSet[j], value: hospitalSet[j] });
      }
  
      // 提取分类筛选项
      var categorySet = [];
      for (var k = 0; k < packages.length; k++) {
        var c = packages[k].category;
        if (c && categorySet.indexOf(c) === -1) {
          categorySet.push(c);
        }
      }
      var itemOptions = [{ text: '全部项目', value: '' }];
      for (var m = 0; m < categorySet.length; m++) {
        itemOptions.push({ text: categorySet[m], value: categorySet[m] });
      }
  
      that.setData({
        allPackages: packages,
        hospitalOptions: hospitalOptions,
        itemOptions: itemOptions
      });
      that._loadPage();
    } catch (err) {
      console.log('加载失败', err);
      that.setData({ loading: false });
    }
  },
  // 模拟分页
  // ========== 分页获取（前端分页） ==========
  _fetchList: function (page) {
    var that = this;
    that.setData({ loading: true });

    var filtered = that._getFilteredList();
    var start = page * PAGE_SIZE;
    var end = start + PAGE_SIZE;
    var slice = filtered.slice(start, end);

    var newList = page === 0 ? slice : that.data.packageList.concat(slice);
    var noMore = end >= filtered.length;

    that.setData({
      packageList: newList,
      loading: false,
      noMore: noMore,
      refreshing: false
    });
  },
  // ========== 根据当前筛选条件过滤 ==========
  _getFilteredList: function () {
    var result = this.data.allPackages;
    var newlist=Object.values(result)
    // 关键词搜索
    // if (this.data.searchValue) {
    //   var kw = this.data.searchValue.toLowerCase();
    //   newlist = newlist.filter(function (p) {
    //     return p.name.toLowerCase().indexOf(kw) !== -1 ||
    //            p.hospital.toLowerCase().indexOf(kw) !== -1;
    //   });
    // }

    // 项目筛选
    if (this.data.filterItem) {
      var cat = this.data.filterItem;
      newlist = newlist.filter(function (p) { return p.category === cat; });
    }

    // 医院筛选
    if (this.data.filterHospital) {
      var hosp = this.data.filterHospital;
      newlist = newlist.filter(function (p) { return p.hospital === hosp; });
    }

    // 排序
    if (this.data.filterSort === 'price-asc') {
      newlist = newlist.slice().sort(function (a, b) { return a.price - b.price; });
    } else if (this.data.filterSort === 'price-desc') {
      newlist = newlist.slice().sort(function (a, b) { return b.price - a.price; });
    }

    return newlist;
  },

  // 搜索框输入
  onSearchChange: function (e) {
    this.setData({ searchValue: e.detail });
  },

  // 搜索确认
  onSearch: function () {
    this._loadData('/package/find',{name:this.data.searchValue});
  },

  // 项目筛选变更
  onItemChange: function (e) {
    this.setData({ filterItem: e.detail });
    this._loadPage();
  },

  // 医院筛选变更
  onHospitalChange: function (e) {
    this.setData({ filterHospital: e.detail });
    this._loadPage();
  },

  // 排序变更
  onSortChange: function (e) {
    this.setData({ filterSort: e.detail });
    this._loadPage();
  },

  // 上拉加载更多
  onLoadMore: function () {
    if (this.data.loading || this.data.noMore) return;
    var page = Math.ceil(this.data.packageList.length / PAGE_SIZE);
    this._fetchList(page);
  },

  // 下拉刷新
  onRefresh: function () {
    this.setData({ refreshing: true });
    this._loadPage();
  },

  // 点击套餐
  onPkgTap: function (e) {
    var id = e.currentTarget.dataset.id;
    // 从 packageList 里找到对应的套餐数据
    var pkg = null;
    for (var i = 0; i < this.data.packageList.length; i++) {
      if (this.data.packageList[i].id === id) {
        pkg = this.data.packageList[i];
        break;
      }
    }
    if (pkg) {
      wx.setStorageSync('currentPkg', pkg);
      wx.navigateTo({ url: '/pages/pkg-detail/pkg-detail' });
    }
    // if (pkg) {
    //   wx.navigateTo({
    //     url: '/pages/booking/booking?id=' + pkg.id
    //       + '&name=' + pkg.name
    //       + '&hospital=' + pkg.hospital
    //       + '&price=' + pkg.price
    //   });
    // }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log(options)
    if(options.name){
      this.setData({filterHospital:options.name})
    }
    this.setData({filterItem:options.category})
    this._loadData('/package/GetAll');
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})