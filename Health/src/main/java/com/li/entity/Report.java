package com.li.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import java.io.Serializable;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

/**
 * <p>
 * 体检报告表
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-25
 */
@Getter
@Setter
public class Report implements Serializable {

    private static final long serialVersionUID = 1L;

    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    private String reportId;

    private String userId;

    private String appointmentId;

    private String reportName;

    private String filePath;

    private String fileType;

    private LocalDate reportDate;

    private String diagnosisAdvice;

    private LocalDateTime createTime;

    private LocalDateTime updateTime;

    private Byte isDeleted;
}
