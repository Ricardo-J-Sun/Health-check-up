package com.li.controller;

import com.li.VO.ResultJson;
import com.li.entity.Hospital;
import com.li.entity.Package;
import com.li.service.PackageService;
import jakarta.annotation.Resource;
import jakarta.annotation.Resources;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * <p>
 * 体检套餐表 前端控制器
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
@RestController
@RequestMapping("/package")
public class PackageController {

    @Resource
    PackageService packageService;
    @GetMapping("GetAll")
    public ResultJson<List<Map<String,Object>>> getAll(){
        return ResultJson.success(packageService.getAll(),"获取套擦餐列表");
    }
    @GetMapping("find")
    public ResultJson<List<Map<String,Object>>> find(String name){
        if(!StringUtils.hasText(name)){
            return ResultJson.success(packageService.getAll(),"查询成功");
        }
        return ResultJson.success(packageService.find(name),"查询成功");
    }
}
