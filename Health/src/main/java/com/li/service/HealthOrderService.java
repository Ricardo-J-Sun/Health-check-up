package com.li.service;

import com.li.entity.HealthOrder;
import com.baomidou.mybatisplus.extension.service.IService;

import java.util.List;
import java.util.Map;

/**
 * <p>
 * 订单信息表 服务类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
public interface HealthOrderService extends IService<HealthOrder> {

    List<Map<String,Object>> getAll(Long open_id);
    boolean mockPaySuccess(String orderId);
    Object getOrderStatus(String orderId);
    Map<String,Object> initOrder(Long open_id);
}
