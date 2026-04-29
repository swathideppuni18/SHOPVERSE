package com.salessavvy.service;

import com.salessavvy.dto.AuthRequest;
import com.salessavvy.dto.AuthResponse;
import com.salessavvy.dto.RegisterRequest;
import com.salessavvy.entity.Role;
import com.salessavvy.entity.User;
import com.salessavvy.exception.BadRequestException;
import com.salessavvy.repository.UserRepository;
import com.salessavvy.security.JwtService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthResponse register(RegisterRequest request) {
                log.info("Register attempt for email: {}", request.getEmail());
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already registered");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.ROLE_USER)
                .build();

        userRepository.save(user);
        String token = jwtService.generateToken(new org.springframework.security.core.userdetails.User(
                user.getEmail(), user.getPassword(), java.util.List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(user.getRole().name()))
        ));

        log.info("Register successful for email: {}", request.getEmail());
        return AuthResponse.builder()
                .token(token)
                .user(AuthResponse.AuthUser.builder()
                        .id(user.getId())
                        .name(user.getName())
                        .email(user.getEmail())
                        .role(user.getRole())
                        .build())
                .build();
    }

    public AuthResponse login(AuthRequest request) {
        log.debug("Authenticating user: {}", request.getEmail());
                try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );
            log.debug("Authentication successful for: {}", request.getEmail());
                } catch (AuthenticationException e) {
            log.error("Authentication failed for: {}", request.getEmail(), e);
                        throw new BadRequestException("Invalid email or password");
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("Invalid credentials"));
        
        log.debug("User found: {}, role: {}", user.getEmail(), user.getRole());
        
        String token = jwtService.generateToken(new org.springframework.security.core.userdetails.User(
                user.getEmail(), user.getPassword(), java.util.List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(user.getRole().name()))
        ));

        return AuthResponse.builder()
                .token(token)
                .user(AuthResponse.AuthUser.builder()
                        .id(user.getId())
                        .name(user.getName())
                        .email(user.getEmail())
                        .role(user.getRole())
                        .build())
                .build();
    }
}
