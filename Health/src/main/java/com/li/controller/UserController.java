package com.li.controller;

import com.li.VO.ResultJson;
import com.li.entity.User;
import com.li.service.FileService;
import com.li.service.UserService;
import io.minio.errors.*;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;

/**
 * <p>
 * 用户信息表 前端控制器
 * </p>
 *
 * @author Ricardo
 * @since 2026-06-23
 */
@RestController
@RequestMapping("/user")
public class UserController {
    @Resource
    UserService userService;
    @Resource
    FileService fileService;

    @PostMapping("/register")
    public ResultJson<Boolean> register(String phone,String password){
        return ResultJson.success(userService.register(phone,password),"注册成功");
    }
    @PostMapping("/login")
    public ResultJson<String> login(String phone,String password){
        return ResultJson.success(userService.login(phone,password),"登陆成功");
    }
    @GetMapping("/getone")
    public ResultJson<User> get_one(Long open_id){
        return ResultJson.success(userService.get_one(open_id));
    }
    @PostMapping("/change")
    public ResultJson<Boolean> change(User user,Long open_id){
        return ResultJson.success(userService.change(user,open_id));
    }
    // 上传头像
    @PostMapping("/uploadAvatar")
    public ResultJson<String> uploadAvatar(@RequestParam("file") MultipartFile file, Long open_id) throws ServerException, InsufficientDataException, ErrorResponseException, IOException, NoSuchAlgorithmException, InvalidKeyException, InvalidResponseException, XmlParserException, InternalException {
        // 上传到 MinIO 的 avatar 桶
        String avatarUrl = fileService.uploadFile(file, "avatar");
        // 更新用户的 avatar 字段
        User user = new User();
        user.setId(open_id);
        user.setAvatar(avatarUrl);
        userService.change(user, open_id);
        return ResultJson.success(avatarUrl, "头像上传成功");
    }

}
