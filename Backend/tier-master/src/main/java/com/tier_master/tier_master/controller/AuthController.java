package com.tier_master.tier_master.controller;

import com.tier_master.tier_master.model.JwtUtil;
import com.tier_master.tier_master.model.User;
import com.tier_master.tier_master.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder; // Import limpio
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            return ResponseEntity.badRequest()
                    .body(Collections.singletonMap("error", "El nombre de usuario ya existe"));
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole(userRepository.count() == 0 ? "ADMIN" : "CLIENTE");
        userRepository.save(user);

        return ResponseEntity.ok(Collections.singletonMap("message", "Registro exitoso"));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        return userRepository.findByUsername(username)
                .filter(u -> passwordEncoder.matches(password, u.getPassword()))
                .map(u -> {
                    // Generamos el token usando tu JwtUtil
                    String token = jwtUtil.generateToken(u.getUsername(), u.getRole());

                    // Devolvemos el token + info del usuario
                    return ResponseEntity.ok(Map.of(
                            "token", token,
                            "username", u.getUsername(),
                            "role", u.getRole()
                    ));
                })
                .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Collections.singletonMap("error", "Credenciales inválidas")));
    }
}


