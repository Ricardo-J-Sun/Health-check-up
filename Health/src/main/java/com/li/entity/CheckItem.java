package com.li.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import java.io.Serializable;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

/**
 * <p>
 * 体检项目字典表
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
@Getter
@Setter
@TableName("check_item")
public class CheckItem implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 内部自增主键
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    /**
     * 体检项目唯一编号，全局唯一
     */
    private String itemId;

    /**
     * 项目名称（如收缩压、空腹血糖、BMI、谷丙转氨酶）
     */
    private String itemName;

    /**
     * 所属检查大类（内科、血液检查、影像检查、心电图等）
     */
    private String itemCategory;

    /**
     * 计量单位（mmHg、mmol/L、kg/m²等）
     */
    private String unit;

    /**
     * 正常参考范围（如90-140、3.9-6.1）
     */
    private String referenceRange;

    /**
     * 是否为数值型指标（1:数值型，可绘制趋势图; 0:描述型）
     */
    private Boolean isNumeric;

    /**
     * 项目说明
     */
    private String description;

    /**
     * 录入时间
     */
    private LocalDateTime createTime;
}
