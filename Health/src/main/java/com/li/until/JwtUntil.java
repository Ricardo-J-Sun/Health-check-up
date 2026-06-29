package com.li.until;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.li.entity.User;

public class JwtUntil {

    private static final String KEY="Ricardo";
    public static String create(User user){
        return JWT.create().withClaim("open_id",user.getId())
                .withClaim("username",user.getUsername())
                .withClaim("phone",user.getPhone())
                .sign(Algorithm.HMAC256(KEY));
    }
    public static User check(String token){
        DecodedJWT verify = JWT.require(Algorithm.HMAC256(KEY)).build().verify(token);
        Long id=verify.getClaim("open_id").asLong();
        String username=verify.getClaim("username").asString();
        String phone=verify.getClaim("phone").asString();
        User user=new User();
        user.setId(id);
        user.setUsername(username);
        user.setPhone(phone);
        return user;
    }
}
