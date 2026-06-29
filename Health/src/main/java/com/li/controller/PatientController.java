package com.li.controller;

import com.li.VO.ResultJson;
import com.li.entity.Patient;
import com.li.service.PackageService;
import com.li.service.PatientService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * <p>
 * 就诊人信息表 前端控制器
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-29
 */
@RestController
@RequestMapping("/patient")
public class PatientController {
    @Resource
    PatientService patientService;

    @GetMapping("/getAll")
    public ResultJson<List<Patient>> getAll(Long open_id){
        return ResultJson.success(patientService.getAll(open_id),"查询成功");
    }
    @PostMapping("/update")
    public ResultJson<Boolean> update(Patient patient){
        return ResultJson.success(patientService.updatePatient(patient));
    }
    @PostMapping("/add")
    public ResultJson<Boolean> add(Patient patient,Long open_id){
        return ResultJson.success(patientService.add(patient,open_id));
    }
    @GetMapping("/delete")
    public ResultJson<Boolean> delete(Patient patient){
        return ResultJson.success(patientService.delete(patient));
    }
}
