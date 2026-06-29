package com.li.controller;

import com.li.entity.Hospital;
import com.li.VO.ResultJson;
import com.li.service.HospitalService;
import jakarta.annotation.Resource;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * <p>
 * 体检机构信息表 前端控制器
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
@RestController
@RequestMapping("/hospital")
public class HospitalController {
    @Resource
    HospitalService hospitalService;
    @GetMapping("find")
    public ResultJson<List<Hospital>> find(){
        return ResultJson.success(hospitalService.find(),"医院查询成功过");
    }
    @GetMapping("search")
    public ResultJson<List<Hospital>> search(String name){
        if(!StringUtils.hasText(name)){
            return ResultJson.success(hospitalService.find(),"查询成功");

        }
        return ResultJson.success(hospitalService.search(name),"查询成功");
    }


}
