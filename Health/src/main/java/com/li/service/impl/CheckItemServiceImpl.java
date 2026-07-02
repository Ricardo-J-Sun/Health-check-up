package com.li.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.li.entity.CheckItem;
import com.li.entity.PackageItem;
import com.li.mapper.CheckItemMapper;
import com.li.service.CheckItemService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

/**
 * <p>
 * 体检项目字典表 服务实现类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
@Service
public class CheckItemServiceImpl extends ServiceImpl<CheckItemMapper, CheckItem> implements CheckItemService {

    @Override
    public List<CheckItem> initPkg(List<PackageItem> list){
        List<CheckItem> list1 = new ArrayList<>();
        for(PackageItem pkgItem:list){
            QueryWrapper<CheckItem> wrapper=new QueryWrapper<>();
            wrapper.eq("item_id",pkgItem.getItemId());
            list1.add(this.getOne(wrapper));
        }
        return list1;
    }
}
