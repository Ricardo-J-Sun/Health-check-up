package com.li.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

/**
 * <p>
 * 体检机构信息表
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
@Getter
@Setter
public class Hospital implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 内部自增主键
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    /**
     * 体检机构唯一编号，全局唯一
     */
    private String hospitalId;

    /**
     * 机构名称
     */
    private String hospitalName;

    /**
     * 用户评分（0.0~5.0）
     */
    private BigDecimal rating;

    /**
     * 累计服务（已体检）人数
     */
    private Integer usedCount;

    /**
     * 机构地址/地点
     */
    private String address;

    /**
     * 机构联系电话
     */
    private String contactPhone;

    /**
     * 营业/接诊时间
     */
    private String businessHours;

    /**
     * 机构录入系统的时间
     */
    private LocalDateTime createTime;
}
