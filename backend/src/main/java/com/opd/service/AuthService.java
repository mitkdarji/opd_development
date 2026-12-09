package com.opd.service;

import com.opd.entity.AppUser;
import com.opd.exception.UnauthorizedException;
import com.opd.repository.AppUserRepository;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

/** Very small login: BCrypt password check, then an opaque in-memory token (cleared on restart). */
@Service
public class AuthService {
    private final AppUserRepository users;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    private final Map<String, String> tokens = new ConcurrentHashMap<>(); // token -> username

    public AuthService(AppUserRepository users) { this.users = users; }

    public String hash(String raw) { return encoder.encode(raw); }

    public String login(String username, String password) {
        AppUser u = users.findByUsername(username)
                .orElseThrow(() -> new UnauthorizedException("Invalid username or password"));
        if (!encoder.matches(password, u.getPasswordHash())) {
            throw new UnauthorizedException("Invalid username or password");
        }
        String token = UUID.randomUUID().toString();
        tokens.put(token, u.getUsername());
        return token;
    }

    public void logout(String token) { tokens.remove(token); }

    public boolean isValid(String token) { return token != null && tokens.containsKey(token); }
}
