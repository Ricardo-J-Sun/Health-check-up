package com.li.service;

import com.li.entity.PackageItem;
import com.baomidou.mybatisplus.extension.service.IService;

import java.util.List;

/**
 * <p>
 * 套餐体检项关联表 服务类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
public interface PackageItemService extends IService<PackageItem> {

    List<PackageItem> searchOne(Long id);
}
