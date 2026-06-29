package com.li.VO;

import lombok.Getter;

@Getter
public enum ResultCode {
    SUCCESS(200),
    FAILED(500),
    UNLOGIN(401), //未登录
    FORBID(403);
    private Integer value;
    ResultCode(Integer value) {
        this.value = value;
    }
}
