package com.li.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.li.entity.CheckItem;
import com.li.entity.Report;
import com.li.entity.ReportItemResult;
import com.li.mapper.ReportItemResultMapper;
import com.li.service.CheckItemService;
import com.li.service.ReportItemResultService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.li.service.ReportService;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * <p>
 * 报告体检项结果表 服务实现类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
@Service
public class ReportItemResultServiceImpl extends ServiceImpl<ReportItemResultMapper, ReportItemResult> implements ReportItemResultService {

    @Resource
    ReportService reportService;
    @Resource
    CheckItemService checkItemService;

    @Override
    public List<Map<String,Object>> getReport(String id){
        QueryWrapper<Report> wrapper = new QueryWrapper<>();
        wrapper.eq("id",id);
        Report report = reportService.getOne(wrapper);
        QueryWrapper<ReportItemResult> wrapper1 = new QueryWrapper<>();
        wrapper1.eq("report_id",report.getReportId());
        List<ReportItemResult> list = this.list(wrapper1);
        List<Map<String,Object>> list1=new ArrayList<>();
        for(ReportItemResult rit:list){
            Map<String,Object> map = new HashMap<>();
            QueryWrapper<CheckItem> wrapper2=new QueryWrapper<>();
            wrapper2.eq("item_id",rit.getItemId());
            CheckItem checkItem = checkItemService.getOne(wrapper2);
            map.put("name",checkItem.getItemName());
            map.put("value",rit.getNumericValue());
            map.put("unit",rit.getUnit());
            map.put("range",rit.getReferenceRange());
            list1.add(map);
        }
        return list1;
    }
}
