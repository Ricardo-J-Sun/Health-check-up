package com.li.VO;


import lombok.Getter;

@Getter
public class ResultJson<T> {
    private Integer code;
    private T content;
    private String message;
    private ResultJson(Integer code, T content, String message){
        this.code = code;
        this.content = content;
        this.message = message;
    }
    public static <T> ResultJson<T> getInstance(ResultCode resultcode, T content, String message){
        return new ResultJson<T>(resultcode.getValue(), content, message);
    }
    public static <T> ResultJson<T> success(T content, String message){
        return getInstance(ResultCode.SUCCESS, content, message);
    }
    public static <T> ResultJson<T> success(T content){
        return ResultJson.success(content,null);
    }
    public static <T> ResultJson<T> failed(T content, String message){
        return getInstance(ResultCode.FAILED, content, message);
    }
    public static <T>ResultJson<T> failed(T content){
        return ResultJson.failed(content,null);
    }
    public static<T> ResultJson<T> unauthorized(String message){
        return getInstance(ResultCode.UNLOGIN, null,message);
    }
}
