package com.li.service.impl;

import com.li.config.NewException;
import com.li.entity.User;
import com.li.service.FileService;
import com.li.service.UserService;
import io.minio.BucketExistsArgs;
import io.minio.MakeBucketArgs;
import io.minio.MinioClient;
import io.minio.PutObjectArgs;
import io.minio.errors.*;
import jakarta.annotation.Resource;
import org.apache.commons.codec.digest.DigestUtils;
import org.apache.commons.io.FilenameUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
public class FileServiceImpl implements FileService {
    @Value("${minio.endpoint}")
    String endPoint;
    @Value("${minio.access-key}")
    String accessKey;
    @Value("${minio.secret-key}")
    String secretKey;
    @Resource
    MinioClient minioClient;
    @Override
    public String uploadFile(MultipartFile file, String bucket) throws IOException, ServerException, InsufficientDataException, ErrorResponseException, NoSuchAlgorithmException, InvalidKeyException, InvalidResponseException, XmlParserException, InternalException {
        try {
            // 检查 bucket 是否存在
            boolean exists = minioClient.bucketExists(
                    BucketExistsArgs.builder().bucket(bucket).build());
            if (!exists) {
                minioClient.makeBucket(
                        MakeBucketArgs.builder().bucket(bucket).build());
            }

            // 先把文件内容读到字节数组，避免流被消费两次
            byte[] fileBytes = file.getBytes();

            // 计算 MD5
            String md5 = DigestUtils.md5Hex(fileBytes);
            String extension = FilenameUtils.getExtension(file.getOriginalFilename());
            String fileName = md5 + "." + extension;

            // 用字节数组创建新的输入流上传
            ByteArrayInputStream inputStream = new ByteArrayInputStream(fileBytes);
            minioClient.putObject(PutObjectArgs.builder()
                    .bucket(bucket)
                    .object(fileName)
                    .stream(inputStream, fileBytes.length, -1)
                    .contentType(file.getContentType())
                    .build());

            return endPoint + "/" + bucket + "/" + fileName;

        } catch (Exception e) {
            e.printStackTrace();
            throw new NewException("文件上传失败: " + e.getMessage());
        }
    }
}
