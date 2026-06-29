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
 * 体检套餐表
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
@Getter
@Setter
public class Package implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 内部自增主键
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    /**
     * 系统全局唯一编号，自动生成
     */
    private String packageId;

    /**
     * 体检套餐官方名称
     */
    private String packageName;

    /**
     * 套餐类型（基础体检、青年体检、中老年体检、专项体检等）
     */
    private String packageType;

    /**
     * 所属体检机构ID（关联hospital.hospital_id）
     */
    private String hospitalId;

    /**
     * 套餐官方售卖价格
     */
    private BigDecimal price;

    /**
     * 标注套餐适配的人群范围
     */
    private String applicableCrowd;

    /**
     * 套餐核心介绍、服务说明
     */
    private String intro;

    /**
     * 套餐前台展示配图
     */
    private String image;

    /**
     * 上架状态（0:下架, 1:上架）
     */
    private Boolean shelfStatus;

    /**
     * 套餐录入系统的时间
     */
    private LocalDateTime createTime;

    /**
     * 操作的管理员账号ID（关联admin.admin_id）
     */
    private String createBy;

    /**
     * 后台补充说明信息
     */
    private String remark;
}
