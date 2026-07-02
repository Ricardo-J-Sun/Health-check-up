package com.li.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.li.entity.Package;
import com.li.entity.PackageItem;
import com.li.mapper.PackageItemMapper;
import com.li.service.PackageItemService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.li.service.PackageService;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * <p>
 * 套餐体检项关联表 服务实现类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
@Service
public class PackageItemServiceImpl extends ServiceImpl<PackageItemMapper, PackageItem> implements PackageItemService {

    @Resource
    PackageService packageService;

    @Override
    public List<PackageItem> searchOne(Long id){
        QueryWrapper<Package> wrapper = new QueryWrapper<>();
        wrapper.eq("id",id);
        Package pkg=packageService.getOne(wrapper);
        QueryWrapper<PackageItem> wrapper1=new QueryWrapper<>();
        wrapper1.eq("package_id",pkg.getPackageId());
        return this.list(wrapper1);
    }
}
