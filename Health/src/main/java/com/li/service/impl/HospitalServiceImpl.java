package com.li.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.li.entity.Hospital;
import com.li.mapper.HospitalMapper;
import com.li.service.HospitalService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * <p>
 * 体检机构信息表 服务实现类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
@Service
public class HospitalServiceImpl extends ServiceImpl<HospitalMapper, Hospital> implements HospitalService {

    @Override
    public List<Hospital> find(){
        QueryWrapper<Hospital> wrapper=new QueryWrapper<>();
        return this.list(wrapper);
    }
    @Override
    public List<Hospital> search(String name){
        QueryWrapper<Hospital> wrapper=new QueryWrapper<>();
        wrapper.like("hospital_name",name);
        return this.list(wrapper);
    }

}
