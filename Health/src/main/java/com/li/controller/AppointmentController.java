package com.li.controller;

import com.li.VO.ResultJson;
import com.li.entity.Appointment;
import com.li.service.AppointmentService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * <p>
 * 体检预约表 前端控制器
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
@RestController
@RequestMapping("/appointment")
public class AppointmentController {
    @Resource
    AppointmentService appointmentService;
    @GetMapping("/addAppointment")
    public ResultJson<Map<String,Object>> addAppoint(Appointment appointment, Long open_id){
        return ResultJson.success(appointmentService.addAppoint(appointment,open_id));
    }
    @GetMapping("/getDetail")
    public ResultJson<Appointment> getDetail(Long id) {
        return ResultJson.success(appointmentService.getDetail(id));
    }

}
