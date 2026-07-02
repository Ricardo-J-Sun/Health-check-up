package com.li.controller;

import com.li.VO.ResultJson;
import com.li.entity.CheckItem;
import com.li.entity.PackageItem;
import com.li.service.CheckItemService;
import com.li.service.PackageItemService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * <p>
 * 体检项目字典表 前端控制器
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
@RestController
@RequestMapping("/checkItem")
public class CheckItemController {
    @Resource
    PackageItemService packageItemService;
    @Resource
    CheckItemService checkItemService;

    @GetMapping("/initPkg")
    public ResultJson<List<CheckItem>> initPkg(Long id){
        return ResultJson.success(checkItemService.initPkg(packageItemService.searchOne(id)),"套餐查看成功");
    }

}
