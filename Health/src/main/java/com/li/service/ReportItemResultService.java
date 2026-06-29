package com.li.service;

import com.li.entity.ReportItemResult;
import com.baomidou.mybatisplus.extension.service.IService;

import java.util.List;
import java.util.Map;

/**
 * <p>
 * 报告体检项结果表 服务类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
public interface ReportItemResultService extends IService<ReportItemResult> {

    List<Map<String,Object>> getReport(String id);
}
