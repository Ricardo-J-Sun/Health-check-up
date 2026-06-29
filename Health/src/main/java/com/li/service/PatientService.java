package com.li.service;

import com.li.entity.Patient;
import com.baomidou.mybatisplus.extension.service.IService;

import java.util.List;

/**
 * <p>
 * 就诊人信息表 服务类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-29
 */
public interface PatientService extends IService<Patient> {

    List<Patient> getAll(Long open_id);
    Boolean updatePatient(Patient patient);
    Boolean add(Patient patient,Long open_d);
    Boolean delete(Patient patient);
}
