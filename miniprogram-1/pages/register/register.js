const {get,post}=require('../../untils/request')
Page({
  data: {
    phone: '',
    code: '',
    pwd: '',
    rePwd: '',
    pwdShow: false,
    codeText: '获取验证码',
    codeDisabled: false,
    countDown: 60 // 倒计时秒数
  },

  // 手机号输入
  inputPhone(e) {
    this.setData({ phone: e.detail.value })
  },

  // 验证码输入
  inputCode(e) {
    this.setData({ code: e.detail.value })
  },

  // 密码输入
  inputPwd(e) {
    this.setData({ pwd: e.detail.value })
  },

  // 重复密码
  inputRePwd(e) {
    this.setData({ rePwd: e.detail.value })
  },

  // 密码显隐切换
  togglePwd() {
    this.setData({ pwdShow: !this.data.pwdShow })
  },

  // 获取验证码 + 倒计时
  getCode() {
    const { phone } = this.data
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({ title: '手机号格式错误', icon: 'none' })
      return
    }
    // 倒计时逻辑
    let count = this.data.countDown
    this.setData({
      codeDisabled: true,
      codeText: `${count}s后重发`
    })
    const timer = setInterval(() => {
      count--
      if (count <= 0) {
        clearInterval(timer)
        this.setData({
          codeDisabled: false,
          codeText: '获取验证码'
        })
      } else {
        this.setData({ codeText: `${count}s后重发` })
      }
    }, 1000)
    // 此处对接后端发送短信接口
    wx.showToast({ title: '验证码已发送' })
  },

  // 注册逻辑
  async register() {
    const { phone, code, pwd, rePwd } = this.data
    if (pwd !== rePwd) {
      wx.showToast({ title: '两次密码不一致', icon: 'none' })
      return
    }
    if (pwd.length < 6) {
      wx.showToast({ title: '密码至少6位', icon: 'none' })
      return
    }
    try{
      
      const res=await post("/user/register",{phone:this.data.phone,password:this.data.pwd})
      this.goLogin()
    }catch{

    }finally{

    }
  },

  // 跳转到登录页
  goLogin() {
    wx.navigateBack()
  }
})