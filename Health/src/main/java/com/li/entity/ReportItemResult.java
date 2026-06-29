package com.li.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

/**
 * <p>
 * 报告体检项结果表
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
@Getter
@Setter
@TableName("report_item_result")
public class ReportItemResult implements Serializable {

    private static final long serialVersionUID = 1L;

    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    private String resultId;

    private String reportId;

    private String itemId;

    private String measuredValue;

    private BigDecimal numericValue;

    private String unit;

    private String referenceRange;

    private Byte isAbnormal;

    private LocalDateTime createTime;

    private LocalDateTime updateTime;

    private Byte isDeleted;
}
