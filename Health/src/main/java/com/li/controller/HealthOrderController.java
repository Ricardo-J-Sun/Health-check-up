package com.li.controller;

import com.li.VO.ResultJson;
import com.li.entity.HealthOrder;
import com.li.service.HealthOrderService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * <p>
 * 订单信息表 前端控制器
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
@RestController
@RequestMapping("/healthOrder")
public class HealthOrderController {
    @Resource
    HealthOrderService healthOrderService;
    @GetMapping("/getAll")
    public ResultJson<List<Map<String,Object>>> getAll(Long open_id){
        return ResultJson.success(healthOrderService.getAll(open_id));
    }
    @GetMapping("/initOrder")
    public ResultJson<Map<String,Object>> initOrder(Long open_id){
        return ResultJson.success(healthOrderService.initOrder(open_id));
    }

}
