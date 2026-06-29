package com.li.health.until;

import com.baomidou.mybatisplus.generator.FastAutoGenerator;
import com.baomidou.mybatisplus.generator.config.OutputFile;
import com.baomidou.mybatisplus.generator.config.rules.NamingStrategy;
import com.baomidou.mybatisplus.generator.engine.FreemarkerTemplateEngine;

import java.util.HashMap;
import java.util.Map;

public class MybatisGenerator {
    public static void main(String[] args) {
        // 定义项目目录
        String basePath = System.getProperty("user.dir");
        String url = "jdbc:mysql://localhost:3306/health_exam?useUnicode=true&characterEncoding=utf8&serverTimezone=Asia/Shanghai";
        // 定义数据表
        String table = "patient";
        //配置生成路径
        Map<OutputFile,String> pathInfo = new HashMap<>();
        pathInfo.put(OutputFile.entity,basePath+ "/src/main/java/com/li/entity");
        pathInfo.put(OutputFile.mapper,basePath+ "/src/main/java/com/li/mapper");
        pathInfo.put(OutputFile.service,basePath+ "/src/main/java/com/li/service");
        pathInfo.put(OutputFile.serviceImpl,basePath+ "/src/main/java/com/li/service/impl");
        pathInfo.put(OutputFile.controller,basePath+ "/src/main/java/com/li/controller");
        pathInfo.put(OutputFile.xml,basePath+ "/src/main/resources/li/mapper");

        // 创建生成器
        FastAutoGenerator generator = FastAutoGenerator.create(url, "root", "123456");
        // 全局配置
        generator.globalConfig(builder -> {
            builder.author("Ricardo")
                    .outputDir(basePath + "/src/main/java")
                    .disableOpenDir();
        });
        // 包配置
        generator.packageConfig(builder -> {
            // 设置父包
            builder.parent("com.li");
            // 配置路径
            builder.pathInfo(pathInfo);
        });
        // 策略配置
        generator.strategyConfig(builder -> {
            // 配置生成的表名
            builder.addInclude(table);
            // entity配置
            builder.entityBuilder()
                    .enableLombok()
                    .naming(NamingStrategy.underline_to_camel)
                    .columnNaming(NamingStrategy.underline_to_camel);
            // controller配置
            builder.controllerBuilder()
                    .enableRestStyle();
            // service配置
            builder.serviceBuilder()
                    .formatServiceFileName("%sService");
        });
        // 模板引擎
        generator.templateEngine(new FreemarkerTemplateEngine());
        // 生成代码
        generator.execute();
    }
}
