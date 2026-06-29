package com.li.service;

import com.li.entity.User;
import com.baomidou.mybatisplus.extension.service.IService;

/**
 * <p>
 * 用户信息表 服务类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-23
 */
public interface UserService extends IService<User> {

    Boolean register(String phone,String password);
    String login(String phone,String password);
    Boolean change(User user,Long open_id);
    User get_one(Long open_id);
}
