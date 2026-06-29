package com.li.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import java.io.Serializable;
import java.time.LocalDate;
import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.Getter;
import lombok.Setter;
import org.springframework.format.annotation.DateTimeFormat;

/**
 * <p>
 * 用户信息表
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-23
 */
@Getter
@Setter
public class User implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 内部自增主键
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Long id;

    /**
     * 用户唯一编号/登录账号，全局唯一
     */
    private String userId;

    /**
     * 用户真实姓名
     */
    private String username;

    /**
     * 注册手机号，全局唯一
     */
    private String phone;

    /**
     * 注册邮箱，全局唯一
     */
    private String email;

    /**
     * 登录密码（不可逆加密存储，长度≥8位）
     */
    private String password;

    /**
     * 用户昵称
     */
    private String nickname;

    /**
     * 性别（0:未知, 1:男, 2:女）
     */
    private Boolean gender;

    /**
     * 出生日期
     */
    @DateTimeFormat(pattern = "yyyy年-M月-d日")
    private LocalDate birthday;

    /**
     * 用户头像存储路径
     */
    private String avatar;

    /**
     * 角色权限（1:普通用户, 2:医生, 3:管理员）
     */
    private Boolean roleType;

    /**
     * 注册时间，系统自动记录
     */
    @JsonIgnore
    private LocalDateTime createTime;

    /**
     * 信息最后更新时间
     */
    @JsonIgnore
    private LocalDateTime updateTime;

    private String idCard;
}
