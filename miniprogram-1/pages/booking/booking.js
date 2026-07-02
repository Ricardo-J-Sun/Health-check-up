const { get,post } = require("../../untils/request");

Page({
  data: {
    step: 0,
    paying: false,
    appointmentId:'',
    orderId:'',
  
    pkgId: 0,
    pkgName: '',
    pkgHospital: '',
    pkgPrice: 0,
    showPatientPicker: false,
    patientList: [],
  
    form: {
      packageId:'',
      userName: '',
      gender: '',
      age: '',
      idCard: '',
      appointDate: '',
      appointTime: '',
      remark: ''
    },
  
    showGender: false,
    genderColumns: ['男', '女'],
  
    showDate: false,
dateColumns: [],

showTime: false,
timeColumns: []
  },

  onLoad: function (options) {
    this.setData({
      'form.packageId': options.id,
      pkgId: options.id || 0,
      pkgName: decodeURIComponent(options.name || '体检套餐'),
      pkgHospital: decodeURIComponent(options.hospital || ''),
      pkgPrice: options.price || 0
    });
    this._initDateColumns();
    this._initTimeColumns();
  },

  // ========== 日期列（未来3个月） ==========
  _initDateColumns: function () {
    var now = new Date();
    var year = now.getFullYear();
    var month = now.getMonth() + 1;
  
    // 年：当前年和下一年
    var years = [];
    years.push(String(year));
    if (month > 9) {
      years.push(String(year + 1));
    }
  
    // 月：从当前月开始
    var months = [];
    for (var m = month; m <= 12; m++) {
      months.push(m < 10 ? '0' + m : String(m));
    }
    if (month > 9) {
      for (var m2 = 1; m2 <= 3; m2++) {
        months.push('0' + m2);
      }
    }
  
    // 日：01-31
    var days = [];
    for (var d = 1; d <= 31; d++) {
      days.push(d < 10 ? '0' + d : String(d));
    }
  
   this.setData({
      dateColumns: [
        { values: years },
        { values: months },
        { values: days }
      ]
    });
  },
  // ========== 时间段列 ==========
  _initTimeColumns: function () {
    var slots = [];
    for (var h = 7; h <= 16; h++) {
      var hStr = h < 10 ? '0' + h : String(h);
      slots.push(hStr + ':00');
      if (h < 16) {
        slots.push(hStr + ':30');
      }
    }
    slots.push('16:30');
  
    this.setData({
      timeColumns: [{ values: slots }]
    });
  },
  // ========== 表单输入 ==========
  onNameChange: function (e) {
    this.setData({ 'form.userName': e.detail });
  },

  onAgeChange: function (e) {
    this.setData({ 'form.age': e.detail });
  },

  onIdCardChange: function (e) {
    this.setData({ 'form.idCard': e.detail });
  },

  onRemarkChange: function (e) {
    this.setData({ 'form.remark': e.detail });
  },

  // ========== 性别选择 ==========
  onGenderTap: function () {
    this.setData({ showGender: true });
  },

  onGenderConfirm: function (e) {
    var val = e.detail.value;
  var genderCode = val === '男' ? 1 : 2;
  this.setData({
    'form.gender': genderCode,
    showGender: false
  });
  },

  onGenderClose: function () {
    this.setData({ showGender: false });
  },

  // ========== 日期选择 ==========
  onDateTap: function () {
    this.setData({ showDate: true });
  },

  onDateConfirm: function (e) {
    var values = e.detail.value;
    this.setData({
      'form.appointDate': values[0] + '-' + values[1] + '-' + values[2],
      showDate: false
    });
  },
  onDateClose: function () {
    this.setData({ showDate: false });
  },

  // ========== 时间段选择 ==========
  onTimeTap: function () {
    this.setData({ showTime: true });
  },

  onTimeConfirm: function (e) {
    var values = e.detail.value;
    console.log(e.detail.values)
    this.setData({
      'form.appointTime': values[0],
      showTime: false
    });
  },

  onTimeClose: function () {
    this.setData({ showTime: false });
  },
  // ========== 选择就诊人 ==========
async onChoosePatient() {
  try {
    var res = await get('/patient/getAll');
    var list = res.content;
    if (typeof list === 'string') list = JSON.parse(list);
    if (!list || !Array.isArray(list)) list = [];
    this.setData({
      patientList: list,
      showPatientPicker: true
    });
  } catch (err) {
    wx.showToast({ title: '加载失败', icon: 'none' });
  }
},

onPickPatient: function (e) {
  var index = e.currentTarget.dataset.index;
  var p = this.data.patientList[index];
  this.setData({
    'form.userName': p.userName,
    'form.gender': p.gender,
    'form.age': p.age,
    'form.idCard': p.idCard,
    showPatientPicker: false
  });
  wx.showToast({ title: '已选择', icon: 'success' });
},

onClosePatientPicker: function () {
  this.setData({ showPatientPicker: false });
},

  // ========== 提交预约 ==========
  async onSubmit() {
    var form = this.data.form;

    if (!form.userName) {
      wx.showToast({ title: '请输入姓名', icon: 'none' });
      return;
    }
    if (!form.gender) {
      wx.showToast({ title: '请选择性别', icon: 'none' });
      return;
    }
    if (!form.age || parseInt(form.age) <= 0 || parseInt(form.age) > 150) {
      wx.showToast({ title: '请输入正确的年龄', icon: 'none' });
      return;
    }
    if (!form.idCard || form.idCard.length < 15) {
      wx.showToast({ title: '请输入正确的身份证号', icon: 'none' });
      return;
    }
    if (!form.appointDate) {
      wx.showToast({ title: '请选择预约日期', icon: 'none' });
      return;
    }
    if (!form.appointTime) {
      wx.showToast({ title: '请选择预约时间段', icon: 'none' });
      return;
    }
    //发送请求
   try{
    const res=await get("/appointment/addAppointment",form)
    console.log(res.content);
    this.setData({ step: 1 ,
      appointmentId:res.content.appointment.appoitmentId,
      orderId:res.content.order.orderId
    });
   }catch{
    console.log('提交失败')
   }
  },

  onCancelPay: function () {
    this.setData({ step: 0 });
  },


  onGoHome: function () {
    wx.redirectTo({ url: '/pages/index/index' });
  },

  onGoOrder: function () {
    wx.redirectTo({ url: '/pages/order/order' });
  },

  // 点击支付按钮
async payOrder(){
  var orderId=this.data.orderId;
  try{
    const res = post("/pay/mockPay",{orderId})
    this.setData({step:2});
  }catch{
    wx.showToast({
      title:'支付失败',
      icon:'error'
    })
  }
}

});