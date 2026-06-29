package com.li.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import java.io.Serializable;
import lombok.Getter;
import lombok.Setter;

/**
 * <p>
 * 套餐体检项关联表
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-22
 */
@Getter
@Setter
@TableName("package_item")
public class PackageItem implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 内部自增主键
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    /**
     * 体检套餐编号（关联package.package_id）
     */
    private String packageId;

    /**
     * 体检项目编号（关联check_item.item_id）
     */
    private String itemId;

    /**
     * 该体检项在套餐内的展示排序
     */
    private Integer sortOrder;
}
