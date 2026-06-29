package com.li.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.li.config.NewException;
import com.li.entity.User;
import com.li.mapper.UserMapper;
import com.li.service.UserService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.li.until.JwtUntil;
import jakarta.annotation.Resource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.concurrent.TimeUnit;

/**
 * <p>
 * 用户信息表 服务实现类
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-23
 */
@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements UserService {

    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public Boolean register(String phone,String password){

        QueryWrapper<User> wrapper=new QueryWrapper<>();
        wrapper.eq("phone",phone);
        if(this.count(wrapper)>0){
            throw new NewException("该手机号已注册");
        }
        User user=new User();
        String time = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmmss"));
        int random = (int)(Math.random() * 900) + 100;
        String user_id="U"+time+random;
        user.setNickname("微信用户");
        user.setPhone(phone);
        user.setPassword(password);
        user.setUserId(user_id);
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return this.save(user);
    }
    @Override
    public String login(String phone,String password){
        QueryWrapper<User> wrapper =new QueryWrapper<>();
        wrapper.eq("phone",phone);
        User user=this.getOne(wrapper);
        if(null==user||!passwordEncoder.matches(password,user.getPassword())){
            throw new NewException("用户名或密码错误");
        }
        return JwtUntil.create(user);
    }
    @Override
    public Boolean change(User user,Long open_id){
        QueryWrapper<User> wrapper=new QueryWrapper<>();
        wrapper.eq("id",open_id);
        return this.update(user,wrapper);
    }
    @Override
    public User get_one(Long open_id){
        QueryWrapper<User> wrapper=new QueryWrapper<>();
        wrapper.eq("id",open_id);
        return this.getOne(wrapper);
    }



}
