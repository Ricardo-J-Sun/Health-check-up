package com.li.controller;

import com.li.VO.ResultJson;
import com.li.service.ReportService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * <p>
 * 体检报告表 前端控制器
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
@RestController
@RequestMapping("/report")
public class ReportController {
    @Resource
    ReportService reportService;

    @GetMapping("/initReport")
    public ResultJson<List<Map<String,Object>>> initReport(Long open_id){
        return ResultJson.success(reportService.initReport(open_id));
    }

}
