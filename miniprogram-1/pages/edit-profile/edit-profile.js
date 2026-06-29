const {get, post } = require("../../untils/request");

Page({
  data: {
    form: {
      avatar: '',
      username: '',
      gender: '',
      birthday: '',
      phone: '',
      email: '',
      idCard: '',
      region: '',
      address: ''
    },

    // 性别选择器
    showGender: false,
    genderColumns: ['男', '女'],

    // 出生日期选择器
    showBirthday: false,
    birthdayColumns: [
      {
        values: (function () {
          var arr = [];
          for (var i = 1940; i <= 2026; i++) arr.push(i + '年');
          return arr;
        })()
      },
      {
        values: (function () {
          var arr = [];
          for (var i = 1; i <= 12; i++) arr.push(i + '月');
          return arr;
        })()
      },
      {
        values: (function () {
          var arr = [];
          for (var i = 1; i <= 31; i++) arr.push(i + '日');
          return arr;
        })()
      }
    ]
  },
//加载信息
 async _initUser(){
  try{
    const res=await get('/user/getone');
    console.log(res);
    this.setData({
      form:res.content
    })
  }catch{
    wx.showToast({
      title:'加载失败',
      icon:'error'
    })
  }
 },
  onLoad: function (options) {
    // 从上一个页面或全局获取用户数据
    if(options.username){
      this.setData({'form.username':options.username})  
    }
    if(options.phne){
      this.setData({'form.phone':options.phone})
    }
    this._initUser();
  },

  // ====== 头像 ======
  onChangeAvatar: function () {
    var that = this;
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: function (res) {
        var tempFilePath = res.tempFilePaths[0];
        // 先显示选中的图片
        that.setData({ 'form.avatar': tempFilePath });
        wx.showToast({ title: '上传中...', icon: 'loading', duration: 10000 });
  
        wx.uploadFile({
          url: 'http://127.0.0.1:8080/user/uploadAvatar',
          filePath: tempFilePath,
          name: 'file',
          formData: { bucket: 'avatar' },
          header: {
            'token': wx.getStorageSync('token')
          },
          success: function (uploadRes) {
            wx.hideToast();
            try {
              var data = JSON.parse(uploadRes.data);
              console.log('状态码:', uploadRes.statusCode);
              console.log('返回数据:', uploadRes.data);
            } catch (e) {
              wx.showToast({ title: '上传失败：' + uploadRes.statusCode, icon: 'none' });
              return;
            }
            if (data.code === 200) {
              var avatarUrl = data.content;
              that.setData({ 'form.avatar': avatarUrl });
            } else {
              wx.showToast({ title: data.message || '上传失败', icon: 'none' });
            }
          },
          fail: function (err) {
            wx.hideToast();
            wx.showToast({ title: '上传失败', icon: 'none' });
            console.log('上传失败', err);
          }
        });
      }
    });
  },

  // ====== 姓名 ======
  onNameChange: function (e) {
    this.setData({ 'form.username': e.detail });
  },

  // ====== 性别 ======
  onGenderTap: function () {
    this.setData({ showGender: true });
  },
  onGenderClose: function () {
    this.setData({ showGender: false });
  },
  onGenderConfirm: function (e) {
    this.setData({
      'form.gender': e.detail.value === '男' ? 1 : 2,
      showGender: false
    });
  },

  // ====== 出生日期 ======
  onBirthdayTap: function () {
    this.setData({ showBirthday: true });
  },
  onBirthdayClose: function () {
    this.setData({ showBirthday: false });
  },
  onBirthdayConfirm: function (e) {
    var values = e.detail.value;
    var year=values[0];
    var month=values[1];
    var day=values[2];
    this.setData({
      'form.birthday': year + '-' + month + '-' + day,
      birthdayTimestamp: e.detail,
      showBirthday: false
    });
  },

  // ====== 手机号 ======
  onPhoneChange: function (e) {
    this.setData({ 'form.phone': e.detail });
  },

  // ====== 邮箱 ======
  onEmailChange: function (e) {
    this.setData({ 'form.email': e.detail });
  },

  // ====== 身份证号 ======
  onIdCardChange: function (e) {
    this.setData({ 'form.idCard': e.detail });
  },

  // ====== 地区 ======
  onRegionTap: function () {
    var that = this;
    wx.chooseLocation({
      success: function (res) {
        that.setData({ 'form.region': res.address });
      },
      fail: function () {
        // 如果 chooseLocation 不可用，可以手动输入
        that.setData({ 'form.region': '请选择地区' });
      }
    });
  },

  // ====== 详细地址 ======
  onAddressChange: function (e) {
    this.setData({ 'form.address': e.detail });
  },

  // ====== 保存 ======
  async onSave() {
    var form = this.data.form;

    // 简单校验
    if (!form.username) {
      wx.showToast({ title: '请输入姓名', icon: 'none' });
      return;
    }
    if (form.phone && !/^1\d{10}$/.test(form.phone)) {
      wx.showToast({ title: '手机号格式不正确', icon: 'none' });
      return;
    }
    if (form.idCard && !/^\d{17}[\dXx]$/.test(form.idCard)) {
      wx.showToast({ title: '身份证号格式不正确', icon: 'none' });
      return;
    }
    if (form.email && !/^[\w.-]+@[\w.-]+\.\w+$/.test(form.email)) {
      wx.showToast({ title: '邮箱格式不正确', icon: 'none' });
      return;
    }
    console.log(form)
    // 保存到全局（实际项目中替换为接口请求）
    try{const res=await post('/user/change',form)
    onChangeAvatar();
    wx.showToast({ title: '保存成功', icon: 'success' })
    wx.redirectTo({ url: '/pages/user/user' })
  }catch{}
  }
});