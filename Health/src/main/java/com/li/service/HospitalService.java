package com.li.service;

import com.li.entity.Hospital;
import com.baomidou.mybatisplus.extension.service.IService;

import java.util.List;

/**
 * <p>
 * 体检机构信息表 服务类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
public interface HospitalService extends IService<Hospital> {
     List<Hospital> find();
     List<Hospital> search(String name);

}
