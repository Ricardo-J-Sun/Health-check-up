package com.li.service;

import com.li.entity.Report;
import com.baomidou.mybatisplus.extension.service.IService;

import java.util.List;
import java.util.Map;

/**
 * <p>
 * 体检报告表 服务类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
public interface ReportService extends IService<Report> {

    List<Map<String,Object>> initReport(Long open_id);
}
