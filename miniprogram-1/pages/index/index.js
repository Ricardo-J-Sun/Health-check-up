
const {get,post}=require('../../untils/request')

Page({

  data: {
    // 城市
    city: '秦皇岛',

    // 搜索
    searchValue: '',

    // 分类图标数据
    categories: [
      { label: '体检医院', emoji: '🏥', color: 'cate-green',  url: '/pages/hospital/hospital' },
      { label: '全部项目', emoji: '📋', color: 'cate-blue',   url: '/pages/package/package' },
      { label: '体检报告', emoji: '📊', color: 'cate-teal',   url: '/pages/data/data' },
      { label: '入职体检', emoji: '💼', color: 'cate-mint',   url: '/pages/package/package' },
      { label: '常规体检', emoji: '🩺', color: 'cate-purple', url: '/pages/package/package' },
      { label: '全身体检', emoji: '🫀', color: 'cate-pink',   url: '/pages/package/package' },
      { label: '中老年体检', emoji: '🧓', color: 'cate-orange', url: '/pages/package/package' },
      { label: '高端体检', emoji: '👑', color: 'cate-gold',   url: '/pages/package/package' }
    ],

    // 筛选标签
    activeTab: 0,
    filterTags: [
      { name: '入职体检' },
      { name: '公务员体检' },
      { name: '公立三甲' },
      { name: '周六体检' },
      { name: '中老年体检' }
    ],

    // 机构列表数据
    instList: [
      
    ]
  },
  
  //点击搜索

  getEntry: function(e){
    wx.navigateTo({url:'/pages/package/package?category=入职体检'})
  },

  // ====== 搜索相关 ======
  onSearchChange: function (e) {
    this.setData({ searchValue: e.detail });
  },

  async onSearch(e) {
    try{
      const res=await get('/hospital/search',{name:this.data.searchValue})
      this.setData({instList:res.content})
    }catch(err){
     console.log('搜索失败',err)
    }finally{

    }
  },

  // ====== 定位 ======
  onLocationTap: function () {
    console.log('选择城市');
  },

  // ====== 分类图标点击 ======
  onCateTap: function (e) {
    var url = e.currentTarget.dataset.url;
    var label=e.currentTarget.dataset.label;
    if (url&&label!=='全部项目') {
      wx.navigateTo({ url: url+'?category='+label });
    }else{
      wx.navigateTo({url:url})
    }

  },

  // ====== 筛选标签切换 ======
  onTabChange: function (e) {
    this.setData({ activeTab: e.detail.index });
  },

  // ====== 机构卡片点击 ======
  onInstTap: function (e) {
    var name = e.currentTarget.dataset.name;
    wx.navigateTo({ url: '/pages/package/package?name=' + name });
  },
  async getHostipal(){
    try{
      const res=await get('/hospital/find',{})
      this.setData({instList:res.content})
    }catch(err){
     console.log('加载失败',err)
    }finally{

    }
  },

  // ====== 初始化 ======
  getInfo(){

  },


  onLoad: function () {
    // 页面加载时的初始化逻辑
    this.getHostipal()
  }

})