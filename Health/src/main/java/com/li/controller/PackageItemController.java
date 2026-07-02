package com.li.controller;

import com.li.VO.ResultJson;
import com.li.entity.PackageItem;
import com.li.service.PackageItemService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * <p>
 * 套餐体检项关联表 前端控制器
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
@RestController
@RequestMapping("/packageItem")
public class PackageItemController {
    @Resource
    PackageItemService packageItemService;

    @GetMapping("/searchOne")
    public ResultJson<List<PackageItem>> searchOne(Long id){
        return ResultJson.success(packageItemService.searchOne(id));
    }
}
