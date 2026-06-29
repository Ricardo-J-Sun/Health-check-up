package com.li.service;

import com.li.entity.Appointment;
import com.baomidou.mybatisplus.extension.service.IService;

import java.util.Map;

/**
 * <p>
 * 体检预约表 服务类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
public interface AppointmentService extends IService<Appointment> {

    Map<String, Object> addAppoint(Appointment appointment, Long open_id);
    Appointment getDetail(Long id);

}
