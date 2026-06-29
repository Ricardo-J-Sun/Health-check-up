const{get,post}=require('../../untils/request')
Page({
  data: {
    phone: '',
    pwd: '',
    pwdShow: false // 密码是否显示
  },

  // 输入手机号
  inputPhone(e) {
    this.setData({
      phone: e.detail.value
    })
  },

  // 输入密码
  inputPwd(e) {
    this.setData({
      pwd: e.detail.value
    })
  },

  // 切换密码显隐
  togglePwd() {
    this.setData({
      pwdShow: !this.data.pwdShow
    })
  },

  // 登录逻辑
  async login() {
    const { phone, pwd } = this.data
    // 简单手机号校验
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({
        title: '手机号格式错误',
        icon: 'none'
      })
      return
    }
    if (pwd.length < 6) {
      wx.showToast({
        title: '密码不能少于6位',
        icon: 'none'
      })
      return
    }
    // 此处替换为后端登录接口请求
    try{
    const res=await post('/user/login',{phone:this.data.phone,password:this.data.pwd})
    wx.setStorageSync('token', res.content)
    console.log('token值：', res.content)
    wx.showToast({ title: '登录成功', icon: 'success' })
    wx.redirectTo({ url: '/pages/index/index' })
    }catch{
      console.log('登陆失败',err)
    }finally{}
  },

  // 跳转到注册页
  goRegister() {
    wx.navigateTo({
      url: '/pages/register/register'
    })
  }
})