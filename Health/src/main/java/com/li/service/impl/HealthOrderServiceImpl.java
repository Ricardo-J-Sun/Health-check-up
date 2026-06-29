package com.li.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.li.entity.Appointment;
import com.li.entity.HealthOrder;
import com.li.entity.Hospital;
import com.li.entity.Package;
import com.li.mapper.HealthOrderMapper;
import com.li.service.AppointmentService;
import com.li.service.HealthOrderService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.li.service.HospitalService;
import com.li.service.PackageService;
import jakarta.annotation.Resource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

/**
 * <p>
 * 订单信息表 服务实现类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
@Service
public class HealthOrderServiceImpl extends ServiceImpl<HealthOrderMapper, HealthOrder> implements HealthOrderService {

    @Resource
    AppointmentService appointmentService;
    @Autowired
    private PackageService packageService;
    @Autowired
    private HospitalService hospitalService;

    @Override
    public List<Map<String,Object>> getAll(Long open_id){
        QueryWrapper<HealthOrder> wrapper=new QueryWrapper<>();
        wrapper.eq("user_id",open_id);
        List<HealthOrder> ho=this.list(wrapper);
        List<Map<String,Object>> list=new ArrayList<>();
        for(HealthOrder order:ho){
            Map<String,Object> map=new HashMap<>();
            map.put("id",order.getId());
            map.put("orderId",order.getOrderId());
            map.put("packageName",order.getPackageName());
            QueryWrapper<Package> wrapper1=new QueryWrapper<>();
            wrapper1.eq("id",order.getPackageId());
            Package p=packageService.getOne(wrapper1);
            QueryWrapper<Hospital> wrapper2=new QueryWrapper<>();
            wrapper2.eq("hospital_id",p.getHospitalId());
            Hospital h=hospitalService.getOne(wrapper2);
            map.put("hospital",h.getHospitalName());
            QueryWrapper<Appointment> wrapper3=new QueryWrapper<>();
            wrapper3.eq("id",order.getAppointmentId());
            Appointment a=appointmentService.getOne(wrapper3);
            map.put("appointmentData",a.getAppointDate());
            map.put("price",order.getAmount());
            map.put("status",order.getOrderStatus());
            list.add(map);
        }
        return list;
    }

    @Override
    public boolean mockPaySuccess(String orderId) {
        QueryWrapper<HealthOrder> wrapper = new QueryWrapper<>();
        wrapper.eq("order_id", orderId);
        HealthOrder order = this.getOne(wrapper);
        if (order == null) {
            return false;
        }
        order.setOrderStatus((byte) 1);  // 1=已支付
        order.setPayTime(LocalDateTime.now());
        QueryWrapper<Appointment> wrapper1=new QueryWrapper<>();
        wrapper1.eq("id",order.getAppointmentId());
        Appointment appoint=appointmentService.getOne(wrapper1);
        appoint.setStatus((byte) 1);
        appointmentService.updateById(appoint);
        return this.updateById(order);
    }

    @Override
    public Object getOrderStatus(String orderId) {
        QueryWrapper<HealthOrder> wrapper = new QueryWrapper<>();
        wrapper.eq("order_id", orderId);
        return this.getOne(wrapper);
    }
    @Override
    public Map<String,Object> initOrder(Long open_id){
        QueryWrapper<HealthOrder> wrapper =new QueryWrapper<>();
        wrapper.eq("user_id",open_id);
        List<HealthOrder> list = this.list(wrapper);
        int pending=0;
        int confirmed=0;
        int completed=0;
        for(HealthOrder ho:list){
            if(ho.getOrderStatus().equals((byte)0)){
                pending++;
            } else if (ho.getOrderStatus().equals((byte)1)) {
                confirmed++;
            } else if (ho.getOrderStatus().equals((byte)2)) {
                completed++;
            }
        }
        Map<String,Object> map=new HashMap<>();
        map.put("pending",pending);
        map.put("confirmed",confirmed);
        map.put("completed",completed);
        return map;
    }
}
