package com.task.management.service;

import java.util.List;

import com.task.management.entities.Task;

public interface TaskService {

	List<Task> getTasksByUser(String name);


	Task createTask(Task task, String username);



	void deleteTask(Long id);

	Task updateTask(Long id, Task taskDetails);

	Task toggleTaskCompletion(Long id);

}
