package com.task.management.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.task.management.serviceimpl.UserService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
	@Autowired
	private UserService userService;

	@PostMapping("/signup")
	public ResponseEntity<?> signup(@RequestBody AuthRequest authRequest) {
		try {
			String token = userService.registerUser(authRequest.getUsername(), authRequest.getPassword());
			return ResponseEntity.ok(new AuthResponse(token,authRequest.getUsername()));
		} catch (Exception e) {
			return ResponseEntity.badRequest().body("Error: " + e.getMessage());
		}
	}

	@PostMapping("/signin")
	public ResponseEntity<?> signin(@RequestBody AuthRequest authRequest) {
		try {
			
			System.out.println("authrequst===>"+authRequest.getUsername());
			String token = userService.authenticateUser(authRequest.getUsername(), authRequest.getPassword());
			return ResponseEntity.ok(new AuthResponse(token,authRequest.getUsername()));
		} catch (Exception e) {
			return ResponseEntity.badRequest().body("Error: " + e.getMessage());
		}
	}
}

class AuthRequest {
	private String username;
	private String password;

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}
}

class AuthResponse {
	private String token;
	private String username;

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public AuthResponse(String token) {
		this.token = token;
	}

	public String getToken() {
		return token;
	}

	public void setToken(String token) {
		this.token = token;
	}

	public AuthResponse(String token, String username) {
		super();
		this.token = token;
		this.username = username;
	}
	
}
