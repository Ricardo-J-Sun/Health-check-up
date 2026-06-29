const { get, post } = require('../../untils/request');

Page({
  data: {
    patients: [],
    showForm: false,
    editingIndex: -1,
    form: {
      userName: '',
      gender: '',
      age: '',
      idCard: ''
    },
    showGenderPicker: false,
    genderColumns: ['男', '女']
  },

  onLoad: function () {
    this._loadPatients();
  },

  onShow: function () {
    this._loadPatients();
  },

  // ========== 加载就诊人列表 ==========
  async _loadPatients() {
    try {
      var res = await get('/patient/getAll');
      var list = res.content;
      if (typeof list === 'string') {
        list = JSON.parse(list);
      }
      if (!list || !Array.isArray(list)) {
        list = [];
      }
      this.setData({ patients: list });
    } catch (err) {
      console.log('加载就诊人失败', err);
    }
  },

  // ========== 显示添加/编辑弹窗 ==========
  onShowForm: function () {
    this.setData({
      showForm: true,
      editingIndex: -1,
      form: { userName: '', gender: '', age: '', idCard: '' }
    });
  },

  onEditTap: function (e) {
    var index = e.currentTarget.dataset.index;
    var p = this.data.patients[index];
    this.setData({
      showForm: true,
      editingIndex: index,
      form: {
        id: p.id,
        userName: p.userName,
        gender: p.gender,
        age: p.age,
        idCard: p.idCard
      }
    });
  },

  onCancelForm: function () {
    this.setData({ showForm: false });
  },

  // ========== 表单输入 ==========
  onFormName: function (e) {
    this.setData({ 'form.userName': e.detail });
  },

  onFormAge: function (e) {
    this.setData({ 'form.age': e.detail });
  },

  onFormIdCard: function (e) {
    this.setData({ 'form.idCard': e.detail });
  },

  // ========== 性别选择 ==========
  onFormGenderTap: function () {
    this.setData({ showGenderPicker: true });
  },

  onConfirmGender: function (e) {
    var val = e.detail.value;
    this.setData({
      'form.gender': val === '男' ? 1 : 2,
      showGenderPicker: false
    });
  },

  onCloseGender: function () {
    this.setData({ showGenderPicker: false });
  },

  // ========== 保存 ==========
  async onSaveForm() {
    var form = this.data.form;

    if (!form.userName) {
      wx.showToast({ title: '请输入姓名', icon: 'none' });
      return;
    }
    if (!form.gender) {
      wx.showToast({ title: '请选择性别', icon: 'none' });
      return;
    }
    if (!form.age || parseInt(form.age) <= 0) {
      wx.showToast({ title: '请输入正确年龄', icon: 'none' });
      return;
    }
    if (!form.idCard || form.idCard.length < 15) {
      wx.showToast({ title: '请输入正确身份证号', icon: 'none' });
      return;
    }

    try {
      if (this.data.editingIndex >= 0) {
        // 编辑
        await post('/patient/update', form);
        wx.showToast({ title: '修改成功', icon: 'success' });
      } else {
        // 新增
        await post('/patient/add', form);
        wx.showToast({ title: '添加成功', icon: 'success' });
      }
      this.setData({ showForm: false });
      this._loadPatients();
    } catch (err) {
      wx.showToast({ title: '保存失败', icon: 'none' });
    }
  },

  // ========== 删除 ==========
  onDeleteTap: function (e) {
    var that = this;
    var id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '提示',
      content: '确定删除该就诊人吗？',
      success: async function (res) {
        if (res.confirm) {
          try {
            await get('/patient/delete', { id: id });
            wx.showToast({ title: '已删除', icon: 'success' });
            that._loadPatients();
          } catch (err) {
            wx.showToast({ title: '删除失败', icon: 'none' });
          }
        }
      }
    });
  }
});