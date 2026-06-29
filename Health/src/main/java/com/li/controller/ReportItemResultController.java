package com.li.controller;

import com.li.VO.ResultJson;
import com.li.entity.ReportItemResult;
import com.li.service.ReportItemResultService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * <p>
 * 报告体检项结果表 前端控制器
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
@RestController
@RequestMapping("/reportItemResult")
public class ReportItemResultController {
    @Resource
    ReportItemResultService reportItemResultService;

    @GetMapping("/getReport")
    public ResultJson<List<Map<String,Object>>> getReport(String id){
        return ResultJson.success(reportItemResultService.getReport(id),"查询报告成功");
    }

}
