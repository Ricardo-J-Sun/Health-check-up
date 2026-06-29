package com.li.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.li.entity.Hospital;
import com.li.entity.Package;
import com.li.mapper.PackageMapper;
import com.li.service.HospitalService;
import com.li.service.PackageService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * <p>
 * 体检套餐表 服务实现类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
@Service
public class PackageServiceImpl extends ServiceImpl<PackageMapper, Package> implements PackageService {

    @Resource
    HospitalService hospitalService;

    public PackageServiceImpl(HospitalService hospitalService) {
        this.hospitalService = hospitalService;
    }

    @Override
    public List<Map<String, Object>> getAll(){
        QueryWrapper<Package> wrapper=new QueryWrapper<>();
        List<Package> packages=this.list(wrapper);
        List<Map<String, Object>> list=new ArrayList<>();
        for(Package p:packages){
            QueryWrapper<Hospital> wrapper2=new QueryWrapper<>();
            Map<String,Object> map=new HashMap<>();
            map.put("pkg",p);
            wrapper2.eq("hospital_id",p.getHospitalId());
            if(wrapper2!=null){
                map.put("hospitai",hospitalService.getOne(wrapper2));
            }
            list.add(map);
        }

        return list;
    }
    @Override
    public List<Map<String,Object>> find(String packageName){
        QueryWrapper<Package> wrapper=new QueryWrapper<>();
        List<Map<String, Object>> list=new ArrayList<>();
        wrapper.like("package_name",packageName);
        if(this.count(wrapper)!=0){
           List<Package> pgk=this.list(wrapper);
           for(Package p:pgk){
               QueryWrapper<Hospital> wrapper2=new QueryWrapper<>();
               Map<String,Object> map=new HashMap<>();
               map.put("pkg",p);
               wrapper2.eq("hospital_id",p.getHospitalId());
               if(wrapper2!=null){
                   map.put("hospitai",hospitalService.getOne(wrapper2));
               }
               list.add(map);
           }

        }else{
            QueryWrapper<Hospital> wrapper1=new QueryWrapper<>();
            wrapper1.like("hospital_name",packageName);
            List<Hospital> hos=hospitalService.list(wrapper1);
            for(Hospital h:hos){
                Map<String,Object> map=new HashMap<>();
                QueryWrapper<Package> wrapper3=new QueryWrapper<>();
                wrapper3.eq("hospital_id",h.getHospitalId());
                map.put("pkg",this.getOne(wrapper3));
                map.put("hospital",h);
                list.add(map);
            }
        }
        return list;
    }
}
