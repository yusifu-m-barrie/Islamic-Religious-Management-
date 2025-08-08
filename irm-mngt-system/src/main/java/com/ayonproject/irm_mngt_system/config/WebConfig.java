package com.ayonproject.irm_mngt_system.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        String origin = System.getenv().getOrDefault("FRONTEND_ORIGIN", "*");
        registry.addMapping("/**")
                .allowedOrigins(origin)
                .allowedMethods("GET","POST","PUT","PATCH","DELETE","OPTIONS")
                .allowCredentials(false);
    }
}
