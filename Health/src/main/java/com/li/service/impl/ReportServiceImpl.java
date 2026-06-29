package com.li.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.li.entity.Appointment;
import com.li.entity.Hospital;
import com.li.entity.Package;
import com.li.entity.Report;
import com.li.mapper.ReportMapper;
import com.li.service.AppointmentService;
import com.li.service.HospitalService;
import com.li.service.PackageService;
import com.li.service.ReportService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * <p>
 * 体检报告表 服务实现类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
@Service
public class ReportServiceImpl extends ServiceImpl<ReportMapper, Report> implements ReportService {

    @Resource
    AppointmentService appointmentService;
    @Resource
    PackageService packageService;
    @Resource
    HospitalService hospitalService;

    @Override
    public List<Map<String,Object>> initReport(Long open_id){
        QueryWrapper<Report> wrapper = new QueryWrapper<>();
        wrapper.eq("user_id",open_id);
        List<Report> report = this.list(wrapper);
        List<Map<String,Object>> list = new ArrayList<>();
        for(Report r:report){
            Map<String,Object> map =new HashMap<>();
            map.put("id",r.getId());
            QueryWrapper<Appointment> wrapper1 =new QueryWrapper<>();
            wrapper1.eq("id",r.getAppointmentId());
            Appointment app=appointmentService.getOne(wrapper1);
            QueryWrapper<Package> wrapper2=new QueryWrapper<>();
            wrapper2.eq("id",app.getPackageId());
            Package pkg= packageService.getOne(wrapper2);
            map.put("type",pkg.getPackageType());
            QueryWrapper<Hospital> wrapper3=new QueryWrapper<>();
            wrapper3.eq("hospital_id",pkg.getHospitalId());
            Hospital hos= hospitalService.getOne(wrapper3);
            map.put("hospital",hos.getHospitalName());
            map.put("status","已出报告");
            map.put("summary",r.getDiagnosisAdvice());
            map.put("advices",r.getDiagnosisAdvice());
            list.add(map);
        }
        return list;
    }
}
