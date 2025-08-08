package com.task.management.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.task.management.entities.Task;
import com.task.management.service.TaskService;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

	@Autowired
	private TaskService taskService;

	@PostMapping("/addTask")
	public ResponseEntity<Task> createTask(@RequestBody Task task, Authentication authentication) {
		Task createdTask = taskService.createTask(task, authentication.getName());
		return ResponseEntity.ok(createdTask);
	}

	@PutMapping("/{id}")
	public ResponseEntity<Task> updateTask(@PathVariable("id") Long id, @RequestBody Task task,
			Authentication authentication) {
		Task updatedTask = taskService.updateTask(id, task);
		return ResponseEntity.ok(updatedTask);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<?> deleteTask(@PathVariable("id") Long id) {
		taskService.deleteTask(id);
		return ResponseEntity.ok().build();
	}

	@GetMapping
	public ResponseEntity<List<Task>> getTasks(Authentication authentication) {
		List<Task> tasks = taskService.getTasksByUser(authentication.getName());
		return ResponseEntity.ok(tasks);
	}

	@PutMapping("/{id}/toggle")
	public ResponseEntity<Task> toggleTaskCompletion(@PathVariable("id") Long id) {
		Task updatedTask = taskService.toggleTaskCompletion(id);
		return ResponseEntity.ok(updatedTask);
	}

}
