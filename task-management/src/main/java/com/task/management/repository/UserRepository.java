package com.task.management.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.task.management.entities.User;

public interface UserRepository extends JpaRepository<User, Long>{

    Optional<User> findByUsername(String username);

}
