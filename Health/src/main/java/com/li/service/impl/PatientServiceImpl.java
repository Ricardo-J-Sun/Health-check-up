package com.li.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.li.entity.Patient;
import com.li.entity.User;
import com.li.mapper.PatientMapper;
import com.li.service.PatientService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.li.service.UserService;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * <p>
 * 就诊人信息表 服务实现类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-29
 */
@Service
public class PatientServiceImpl extends ServiceImpl<PatientMapper, Patient> implements PatientService {

    @Resource
    UserService userService;
    @Override
    public List<Patient> getAll(Long open_id){
        QueryWrapper<User> wrapper = new QueryWrapper<>();
        wrapper.eq("id",open_id);
        User user = userService.getOne(wrapper);
        QueryWrapper<Patient> wrapper1 = new QueryWrapper<>();
        wrapper1.eq("user_id",user.getUserId());

        return this.list(wrapper1);
    }
    @Override
    public Boolean updatePatient(Patient patient) {
        QueryWrapper<Patient> wrapper = new QueryWrapper<>();
        wrapper.eq("id", patient.getId());
        return this.update(patient, wrapper);
    }
    @Override
    public Boolean add(Patient patient,Long open_id){
        QueryWrapper<User> wrapper = new QueryWrapper<>();
        wrapper.eq("id",open_id);
        User user=userService.getOne(wrapper);
        patient.setUserId(user.getUserId());
        return this.save(patient);
    }
    @Override
    public Boolean delete(Patient patient){
        QueryWrapper<Patient> wrapper = new QueryWrapper<>();
        wrapper.eq("id",patient.getId());
        return this.remove(wrapper);
    }

}
