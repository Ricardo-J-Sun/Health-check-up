const BASE_URL = 'http://10.168.71.13:8080'

let requestCount = 0

const showLoading = () => {
  if (requestCount === 0) {
    wx.showLoading({ title: '加载中...' })
  }
  requestCount++
}

const hideLoading = () => {
  requestCount--
  if (requestCount === 0) {
    wx.hideLoading()
  }
}
/// 把对象转成 FormData 字符串
const toFormData = (data) => {
  var parts = []
  for (var key in data) {
    if (data.hasOwnProperty(key)) {
      parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
    }
  }
  return parts.join('&')
}

const request = (options) => {
  const { url, method = 'GET', data = {}, header = {} } = options
  return new Promise((resolve, reject) => {

    showLoading()
    // 从本地缓存取 token
    const token = wx.getStorageSync('token') || ''
    
// POST/PUT 转成 FormData 格式
var requestData = data
var contentType = 'application/json'
if ((method === 'POST' || method === 'PUT') && data && Object.keys(data).length > 0) {
  requestData = toFormData(data)
  contentType = 'application/x-www-form-urlencoded'
}

    wx.request({
      url: BASE_URL + url,
      method,
      data:requestData,
      header: {
        'Content-Type': contentType,
        'token': token || '',
        ...header
      },
      success(res) {
        hideLoading()
        if (res.statusCode === 200) {
          // 根据你后端的返回格式做统一判断
          if (res.data.code === 0 || res.data.code === 200) {
            resolve(res.data)
          } else if (res.data.code === 401) {
            // token 过期，跳登录页
            console.log('401未授权，token可能无效')
            wx.navigateTo({ url: '/pages/login/login' })
            reject(res.data)
          } else {
            // 业务错误
            wx.showToast({ title: res.data.message || '请求失败', icon: 'none' })
            reject(res.data)
          }
        } else {
          wx.showToast({ title: '网络异常', icon: 'none' })
          reject(res)
        }
      },
      fail(err) {
        hideLoading()
        wx.showToast({ title: '网络连接失败', icon: 'none' })
        reject(err)
      }
    })
  })
}

// 导出便捷方法
const get = (url, data) => request({ url, method: 'GET', data })
const post = (url, data) => request({ url, method: 'POST', data })
const put = (url, data) => request({ url, method: 'PUT', data })
const del = (url, data) => request({ url, method: 'DELETE', data })

module.exports = { request, get, post, put, del }