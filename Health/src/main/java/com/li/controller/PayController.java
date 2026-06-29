package com.li.controller;

import com.li.VO.ResultJson;
import com.li.service.HealthOrderService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/pay")
public class PayController {
    @Resource
    HealthOrderService healthOrderService;

    // 用户确认支付 → 修改订单状态为已支付
    @PostMapping("/mockPay")
    public ResultJson<Boolean> mockPay(Long open_id, String orderId) {
        boolean result = healthOrderService.mockPaySuccess(orderId);
        return ResultJson.success(result, "支付成功");
    }

    // 查询订单状态
    @GetMapping("/getOrderStatus")
    public ResultJson getOrderStatus(String orderId) {
        return ResultJson.success(healthOrderService.getOrderStatus(orderId));
    }
}
