const {get,post}=require('../../untils/request')
Page({
  data: {
    statusBarHeight: 20,
    navBarHeight: 64,
    selectType:'',
    selectTime:'',
    selectScore:'',
    // ---- 筛选 ----
    filterType: [
      { text: '全部类型', value: '' },
      { text: '入职体检', value: '入职体检' },
      { text: '健康体检', value: '健康体检' },
      { text: '专项体检', value: '专项体检' }
    ],
    filterTime: [
      { text: '全部时间', value: '' },
      { text: '最近一月', value: '1m' },
      { text: '最近三月', value: '3m' },
      { text: '最近半年', value: '6m' }
    ],
    filterScore: [
      { text: '全部评分', value: '' },
      { text: '优秀(90+)', value: '90' },
      { text: '良好(70-89)', value: '70' },
      { text: '一般(<70)', value: '0' }
    ],

    // ---- 列表 ----
    records: [],
    allRecords: [],
    loading: false,

    // ---- 详情 ----
    showDetail: false,
    detailRecord: null
  },

  onLoad: function () {
    this._initMockData();
  },

  // ========== 初始化模拟数据 ==========
  // _initMockData: function () {
  //   var records = [
  //     {
  //       id: 1,
  //       type: '健康体检',
  //       date: '2026-05-20',
  //       hospital: '市第一人民医院',
  //       score: 92,
  //       scoreWidth: '92%',
  //       scoreClass: 'score-green',
  //       status: '已出报告',
  //       tagColor: 'success',
  //       metrics: [
  //         { name: '血压', value: '120/80', unit: 'mmHg', range: '90-140/60-90', status: '正常', pointerLeft: '50%', statusColor: '#2eb6a4' },
  //         { name: '血糖', value: '5.2', unit: 'mmol/L', range: '3.9-6.1', status: '正常', pointerLeft: '48%', statusColor: '#2eb6a4' },
  //         { name: 'BMI', value: '22.5', unit: 'kg/m²', range: '18.5-24.9', status: '正常', pointerLeft: '62%', statusColor: '#2eb6a4' },
  //         { name: '血脂', value: '5.8', unit: 'mmol/L', range: '2.8-5.7', status: '偏高', pointerLeft: '88%', statusColor: '#f0a020' },
  //         { name: '肝功能', value: '正常', unit: '', range: '-', status: '正常', pointerLeft: '35%', statusColor: '#2eb6a4' },
  //         { name: '肾功能', value: '正常', unit: '', range: '-', status: '正常', pointerLeft: '40%', statusColor: '#2eb6a4' }
  //       ],
  //       barData: [
  //         { label: '血压', value: 85, barClass: 'bar-w-68' },
  //         { label: '血糖', value: 78, barClass: 'bar-w-62' },
  //         { label: 'BMI', value: 90, barClass: 'bar-w-72' },
  //         { label: '血脂', value: 65, barClass: 'bar-w-52' },
  //         { label: '肝功', value: 95, barClass: 'bar-w-76' },
  //         { label: '肾功', value: 92, barClass: 'bar-w-74' }
  //       ],
  //       summary: '整体健康状况良好，各项指标基本在正常范围内。血脂略偏高，建议注意饮食结构，减少高脂肪食物摄入，适当增加有氧运动，三个月后复查血脂。',
  //       advices: [
  //         { icon: '🍎', title: '饮食建议', desc: '减少油腻食物，增加蔬果和粗粮摄入，每日饮水不少于2000ml' },
  //         { icon: '🏃', title: '运动建议', desc: '建议每周3-5次有氧运动，每次30分钟以上，如快走、慢跑、游泳' },
  //         { icon: '😴', title: '作息建议', desc: '保持规律作息，建议每晚23点前入睡，保证7-8小时睡眠' },
  //         { icon: '📋', title: '复查建议', desc: '三个月后复查血脂四项，如持续偏高建议就医咨询' }
  //       ]
  //     },
  //     {
  //       id: 2,
  //       type: '入职体检',
  //       date: '2026-04-10',
  //       hospital: '中心医院',
  //       score: 88,
  //       scoreWidth:'88%',
  //       scoreClass: 'score-green',
  //       status: '已出报告',
  //       tagColor: 'success',
  //       metrics: [
  //         { name: '血压', value: '118/76', unit: 'mmHg', range: '90-140/60-90', status: '正常', pointerLeft: '45%', statusColor: '#2eb6a4' },
  //         { name: '血糖', value: '4.8', unit: 'mmol/L', range: '3.9-6.1', status: '正常', pointerLeft: '38%', statusColor: '#2eb6a4' },
  //         { name: 'BMI', value: '24.1', unit: 'kg/m²', range: '18.5-24.9', status: '正常', pointerLeft: '80%', statusColor: '#2eb6a4' },
  //         { name: '血脂', value: '5.2', unit: 'mmol/L', range: '2.8-5.7', status: '正常', pointerLeft: '78%', statusColor: '#2eb6a4' },
  //         { name: '肝功能', value: '正常', unit: '', range: '-', status: '正常', pointerLeft: '30%', statusColor: '#2eb6a4' },
  //         { name: '肾功能', value: '正常', unit: '', range: '-', status: '正常', pointerLeft: '38%', statusColor: '#2eb6a4' }
  //       ],
  //       barData: [
  //         { label: '血压', value: 82, barClass: 'bar-w-66' },
  //         { label: '血糖', value: 72, barClass: 'bar-w-58' },
  //         { label: 'BMI', value: 88, barClass: 'bar-w-70' },
  //         { label: '血脂', value: 80, barClass: 'bar-w-64' },
  //         { label: '肝功', value: 92, barClass: 'bar-w-74' },
  //         { label: '肾功', value: 90, barClass: 'bar-w-72' }
  //       ],
  //       summary: '入职体检各项指标均正常，身体健康状况良好，符合入职体检要求。',
  //       advices: [
  //         { icon: '🍎', title: '饮食建议', desc: '保持均衡饮食，注意营养搭配' },
  //         { icon: '🏃', title: '运动建议', desc: '保持适度运动，每周至少2次' },
  //         { icon: '😴', title: '作息建议', desc: '注意劳逸结合，避免过度劳累' }
  //       ]
  //     },
  //     {
  //       id: 3,
  //       type: '专项体检',
  //       date: '2026-03-05',
  //       hospital: '市第一人民医院',
  //       score: 75,
  //       scoreWidth:'75%',
  //       scoreClass: 'score-orange',
  //       status: '已出报告',
  //       tagColor: 'warning',
  //       metrics: [
  //         { name: '血压', value: '138/88', unit: 'mmHg', range: '90-140/60-90', status: '偏高', pointerLeft: '82%', statusColor: '#f0a020' },
  //         { name: '血糖', value: '6.8', unit: 'mmol/L', range: '3.9-6.1', status: '偏高', pointerLeft: '85%', statusColor: '#f0a020' },
  //         { name: 'BMI', value: '26.2', unit: 'kg/m²', range: '18.5-24.9', status: '超重', pointerLeft: '90%', statusColor: '#e05050' },
  //         { name: '血脂', value: '5.5', unit: 'mmol/L', range: '2.8-5.7', status: '正常', pointerLeft: '75%', statusColor: '#2eb6a4' },
  //         { name: '肝功能', value: '正常', unit: '', range: '-', status: '正常', pointerLeft: '32%', statusColor: '#2eb6a4' },
  //         { name: '肾功能', value: '正常', unit: '', range: '-', status: '正常', pointerLeft: '42%', statusColor: '#2eb6a4' }
  //       ],
  //       barData: [
  //         { label: '血压', value: 60, barClass: 'bar-w-52' },
  //         { label: '血糖', value: 55, barClass: 'bar-w-52' },
  //         { label: 'BMI', value: 50, barClass: 'bar-w-52' },
  //         { label: '血脂', value: 78, barClass: 'bar-w-62' },
  //         { label: '肝功', value: 90, barClass: 'bar-w-72' },
  //         { label: '肾功', value: 88, barClass: 'bar-w-70' }
  //       ],
  //       summary: '血压和血糖偏高，BMI超重，需要引起重视。建议调整生活方式，控制饮食，加强运动，定期监测。',
  //       advices: [
  //         { icon: '🍎', title: '饮食建议', desc: '低盐低糖饮食，控制碳水化合物摄入，多吃蔬菜，少吃甜食和精加工食品' },
  //         { icon: '🏃', title: '运动建议', desc: '每天至少40分钟中等强度运动，如快走、骑车，有助于降压降糖和控制体重' },
  //         { icon: '😴', title: '作息建议', desc: '避免熬夜，减少压力，保持心情舒畅' },
  //         { icon: '🏥', title: '就医建议', desc: '建议携带体检报告至内科就诊，评估是否需要药物干预' }
  //       ]
  //     }
  //   ];

  //   this.setData({
  //     allRecords: records,
  //     records: records
  //   });
  // },

  // ========== 筛选 ==========
  onTypeChange: function (e) {
    // dropdown-item change 后自动触发
    this.setData({selectType:e.detail})
    this._applyFilter();
  },
  onTimeChange:function(e){
    this.setData({selectTime:e.detail})
    this._applyFilter();
  },
  onScoreChange:function(e){
    this.setData({selectScore:e.detail})
    this._applyFilter();
  },

  _applyFilter: function () {
    var self = this;
    var result = this.data.allRecords.slice();
    if (this.data.selectType) {
        result = result.filter(function (r) { return r.type === this.data.selectType; }.bind(this));
    }
    if (this.data.selectTime) {
        var now = new Date();
        var months = parseInt(this.data.selectTime);
        var cutoff = new Date(now.getFullYear(), now.getMonth() - months, now.getDate());
        result = result.filter(function (r) {
          return new Date(r.date) >= cutoff;
        });
    }
    if (this.data.selectScore) {
        var min = parseInt(this.data.selectScore);
        result = result.filter(function (r) { return r.score >= min; });
    }

    this.setData({ records: result });
  },

  // ========== 列表 → 详情 ==========
  onRecordTap: function (e) {
    var id = e.currentTarget.dataset.id;
    var record = null;
    for (var i = 0; i < this.data.allRecords.length; i++) {
      if (this.data.allRecords[i].id === id) {
        record = this.data.allRecords[i];
        break;
      }
    }
    if (record) {
      this._loadDetail(id, record);
    }
  },
  
  async _loadDetail(id, record) {
    try {
      var res = await get('/reportItemResult/getReport', { id: id });  // 改成你实际的接口路径
      var metrics = res.content || [];
  
      var detailMetrics = metrics.map(function (item) {
        var pointerLeft = '50%';
        var status = '正常';
        var statusColor = '#2eb6a4';
  
        if (item.value !== null && item.range !== null) {
          var rangeParts = item.range.split('-');
          var min = parseFloat(rangeParts[0]);
          var max = parseFloat(rangeParts[1]);
          var val = parseFloat(item.value);
  
          var percent = ((val - min) / (max - min)) * 100;
          if (percent < 0) percent = 0;
          if (percent > 100) percent = 100;
          pointerLeft = percent + '%';
  
          if (val < min || val > max) {
            status = val > max ? '偏高' : '偏低';
            statusColor = '#f0a020';
          }
        }
  
        return {
          name: item.name || '',
          value: item.value !== null ? String(item.value) : '-',
          unit: item.unit || '',
          range: item.range || '-',
          pointerLeft: pointerLeft,
          status: status,
          statusColor: statusColor
        };
      });
  
      // 自动生成柱状图
      var barData = detailMetrics.filter(function (m) {
        return m.value !== '-' && m.range !== '-';
      }).map(function (m) {
        var rangeParts = m.range.split('-');
        var min = parseFloat(rangeParts[0]);
        var max = parseFloat(rangeParts[1]);
        var val = parseFloat(m.value);
        var percent = Math.round(((val - min) / (max - min)) * 100);
        if (percent < 0) percent = 0;
        if (percent > 100) percent = 100;
  
        var widths = [52, 58, 62, 64, 66, 68, 70, 72, 74, 76, 80, 85, 88, 90, 92];
        var closest = widths[0];
        for (var i = 0; i < widths.length; i++) {
          if (Math.abs(widths[i] - percent) < Math.abs(closest - percent)) {
            closest = widths[i];
          }
        }
  
        return {
          label: m.name,
          value: Math.round(percent * 0.9 + 10),
          barClass: 'bar-w-' + closest
        };
      });
  
      this.setData({
        showDetail: true,
        detailRecord: {
          score: record.score || 0,
          type: record.type || '',
          date: record.date || '',
          hospital: record.hospital || '',
          metrics: detailMetrics,
          barData: barData,
          summary: record.summary || '',
          advices: record.advices || []
        }
      });
    } catch (err) {
      console.log('加载详情失败', err);
      wx.showToast({ title: '加载失败', icon: 'none' });
    }
  },
  // ========== 详情 → 返回列表 ==========
  onBackToList: function () {
    this.setData({ showDetail: false, detailRecord: null });
  },
  //初始化报告
  async _initReport(){
    try{
      const res=await get('/report/initReport');
      var list = res.content || [];
      console.log(list)
      var records = list.map(function (item) {
        return {
          id: item.id,
          type: item.type || '',
          hospital: item.hospital || '',
          status: item.status || '',
          date: '',
          score: 88,
          scoreWidth: '88%',
          scoreClass: 'score-green',
          tagColor: 'success',
          summary:  item.summary,
          advices:  item.advices
        };
      });
  
      this.setData({
        allRecords: records,
        records: records
      });
    }catch{
      wx.showToast({
        title:'加载失败',
        icon:'error'
      })
    }
  },

  onLoad: function (options) {
  
    this._initReport()
    var winInfo = wx.getWindowInfo();
    this.setData({
      statusBarHeight: winInfo.statusBarHeight || 20,
      navBarHeight: (winInfo.statusBarHeight || 20) + 44
    });
  },

  onShareAppMessage: function () {}
});