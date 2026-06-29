package com.li.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.li.entity.Appointment;
import com.li.entity.HealthOrder;
import com.li.entity.Package;
import com.li.mapper.AppointmentMapper;
import com.li.service.AppointmentService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.li.service.HealthOrderService;
import com.li.service.PackageService;
import jakarta.annotation.Resource;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

/**
 * <p>
 * 体检预约表 服务实现类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
@Service
public class AppointmentServiceImpl extends ServiceImpl<AppointmentMapper, Appointment> implements AppointmentService {

    @Resource
    PackageService packageService;
    @Lazy
    @Resource
    HealthOrderService healthOrderService;
    @Override
    public Map<String, Object> addAppoint(Appointment appointment, Long open_id) {
        // 1. 创建预约记录
        String time = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmmss"));
        int random = (int)(Math.random() * 900) + 100;
        String appoint_id = "A" + time + random;
        appointment.setAppointmentId(appoint_id);
        appointment.setUserId(open_id.toString());
        appointment.setStatus((byte) 0);  // 0=待支付
        this.save(appointment);

        // 2. 同时创建订单（未支付状态）
        QueryWrapper<Package> wrapper = new QueryWrapper<>();
        wrapper.eq("id", appointment.getPackageId());
        Package pk=packageService.getOne(wrapper);
        HealthOrder order = new HealthOrder();
        String orderId = "ORD" + time + random;
        order.setOrderId(orderId);
        order.setAppointmentId(appointment.getId().toString());
        order.setUserId(open_id.toString());
        order.setPackageId(appointment.getPackageId());
        order.setPackageName(pk.getPackageName());
        order.setAmount(pk.getPrice());
        order.setOrderStatus((byte) 0);  // 0=待支付
        healthOrderService.save(order);

        // 3. 返回预约信息和订单信息
        Map<String, Object> result = new HashMap<>();
        result.put("appointment", appointment);
        result.put("order", order);
        return result;
    }
    @Override
    public Appointment getDetail(Long id){
        QueryWrapper<HealthOrder> wrapper = new QueryWrapper<>();
        wrapper.eq("id",id);
        HealthOrder h = healthOrderService.getOne(wrapper);
        QueryWrapper<Appointment> wrapper2=new QueryWrapper<>();
        wrapper2.eq("id",h.getAppointmentId());


        return this.getOne(wrapper2);
    }
}
