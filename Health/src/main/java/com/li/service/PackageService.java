package com.li.service;

import com.li.entity.Hospital;
import com.li.entity.Package;
import com.baomidou.mybatisplus.extension.service.IService;

import java.util.List;
import java.util.Map;

/**
 * <p>
 * 体检套餐表 服务类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
public interface PackageService extends IService<Package> {

    List<Map<String, Object>> getAll();
    List<Map<String,Object>> find(String packageName);

}
