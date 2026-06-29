package com.li.config;

import com.baomidou.mybatisplus.core.toolkit.StringUtils;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.li.VO.ResultJson;
import com.li.entity.User;
import com.li.until.HttpNewRequest;
import com.li.until.JwtUntil;
import jakarta.annotation.Resource;
import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Component;
import org.springframework.util.AntPathMatcher;

import java.io.IOException;
import java.util.List;
import java.util.concurrent.TimeUnit;

@Component
@ConfigurationProperties(prefix="ignore.white")
public class AuthorizationFilter implements Filter {
    List<String> urls;
    public void setUrls(List<String> urls) {
        this.urls = urls;
    }
    @Resource
    ObjectMapper objectMapper;
    @Value("${allow.origin}")
    String allowOrigin;

    @Override
    public void doFilter(ServletRequest servletRequest, ServletResponse servletResponse, FilterChain filterChain) throws IOException, ServletException {
        if(servletRequest instanceof HttpServletRequest request&& servletResponse instanceof HttpServletResponse response){
            //如果前端向后端发请求，请求头内容会先发一个OPTION
            if("OPTIONS".equals(request.getMethod())){
                filterChain.doFilter(servletRequest,servletResponse);
                return;
            }
            //循环白名单地址与当前请求，有地址对应则通过
            AntPathMatcher pathMather=new AntPathMatcher();
            for(String url:urls){
                if(pathMather.match(url,request.getServletPath())){
                    filterChain.doFilter(servletRequest,servletResponse);
                    return;
                }
            }
            //如果是http 请求，获取请求头的token
            String token=request.getHeader("token");
            if(StringUtils.isBlank( token)){
                //如果token是空返回401
                error(response,ResultJson.unauthorized("用户未登录"));
                return;
            }
            //如果有校验是否正确
            User user = null;
            try {
                user = JwtUntil.check(token);
            }catch(Exception e){
                e.printStackTrace();
                error(response, ResultJson.unauthorized("非法请求"));
                return;
            }

            //  创建一个新的request，将登录用户id保存到request参数列表中，为了方便controller可以直接获取到
            HttpNewRequest newRequest  = new HttpNewRequest(request);
            newRequest.addParams("open_id", String.valueOf(user.getId()));
            filterChain.doFilter(newRequest,response);
        }
        else{
            filterChain.doFilter(servletRequest,servletResponse);
        }
    }


    private void error(HttpServletResponse response, ResultJson resultJson)throws IOException {
        response.setHeader("Content-Type", "application/json;charset=utf-8");
        response.setHeader("Access-Control-Allow-Origin", allowOrigin);
        response.setHeader("Access-Control-Allow-Methods", "*");
        response.setHeader("Access-Control-Allow-Headers", "*");
        response.getWriter().write(objectMapper.writeValueAsString(resultJson));
    }

}
