package com.li.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import java.io.Serializable;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import lombok.Getter;
import lombok.Setter;

/**
 * <p>
 * 体检预约表
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
@Getter
@Setter
public class Appointment implements Serializable {

    private static final long serialVersionUID = 1L;

    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    private String appointmentId;

    private String userId;

    private String packageId;

    private LocalDate appointDate;

    private Byte status;

    private String remark;

    private LocalDateTime createTime;

    private LocalDateTime updateTime;

    private Byte isDeleted;

    private String userName;

    private Integer gender;

    private int age;

    private String idCard;

    private LocalTime appointTime;
}
