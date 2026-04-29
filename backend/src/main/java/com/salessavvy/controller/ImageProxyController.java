package com.salessavvy.controller;

import org.springframework.core.io.InputStreamResource;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.TimeUnit;

@RestController
@RequestMapping("/api/images")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class ImageProxyController {

    @GetMapping("/proxy")
    public ResponseEntity<InputStreamResource> proxy(@RequestParam("url") String url) {
        try {
            if (url == null || url.isEmpty()) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
            }
            
            URL imageUrl = new URL(url);
            HttpURLConnection conn = (HttpURLConnection) imageUrl.openConnection();
            conn.setInstanceFollowRedirects(true);
            conn.setRequestProperty("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36");
            conn.setRequestProperty("Accept", "image/*,*/*;q=0.8");
            conn.setRequestProperty("Referer", "https://unsplash.com/");
            conn.setConnectTimeout(10000);
            conn.setReadTimeout(30000);

            int status = conn.getResponseCode();
            if (status == HttpURLConnection.HTTP_OK) {
                String contentType = conn.getContentType();
                InputStream is = conn.getInputStream();
                InputStreamResource resource = new InputStreamResource(is);

                HttpHeaders headers = new HttpHeaders();
                if (contentType != null && !contentType.isEmpty()) {
                    headers.setContentType(MediaType.parseMediaType(contentType));
                } else {
                    headers.setContentType(MediaType.IMAGE_JPEG);
                }
                headers.setCacheControl(CacheControl.maxAge(7, TimeUnit.DAYS).cachePublic());
                headers.set("Access-Control-Allow-Origin", "*");

                return new ResponseEntity<>(resource, headers, HttpStatus.OK);
            } else if (status == 404 || status == 410) {
                // Image not found on remote server, return placeholder redirect
                return ResponseEntity.status(HttpStatus.FOUND)
                        .header(HttpHeaders.LOCATION, "/placeholder.svg")
                        .build();
            } else {
                System.err.println("Proxy failed: HTTP " + status + " for URL: " + url);
                return ResponseEntity.status(HttpStatus.BAD_GATEWAY).build();
            }
        } catch (Exception e) {
            System.err.println("Error proxying image from " + url + ": " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY).build();
        }
    }
}
