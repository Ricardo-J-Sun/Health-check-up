package com.li.service;

import com.li.entity.CheckItem;
import com.baomidou.mybatisplus.extension.service.IService;
import com.li.entity.PackageItem;

import java.util.List;

/**
 * <p>
 * 体检项目字典表 服务类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
public interface CheckItemService extends IService<CheckItem> {

    List<CheckItem> initPkg(List<PackageItem> list);
}
