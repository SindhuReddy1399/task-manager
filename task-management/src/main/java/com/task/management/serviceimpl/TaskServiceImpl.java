package com.task.management.serviceimpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.task.management.entities.Task;
import com.task.management.entities.User;
import com.task.management.repository.TaskRepository;
import com.task.management.repository.UserRepository;
import com.task.management.service.TaskService;

@Service
public class TaskServiceImpl implements TaskService {
	
	@Autowired
	private TaskRepository taskRepository;
	@Autowired
    private UserRepository userRepository;

   

	@Override
    public Task createTask(Task task, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        task.setUserName(username);
        return taskRepository.save(task);
    }

	@Override
    public Task updateTask(Long id, Task taskDetails) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Task not found"));
       
        task.setTitle(taskDetails.getTitle());
        task.setDescription(taskDetails.getDescription());
        task.setDueDate(taskDetails.getDueDate());
        task.setPriority(taskDetails.getPriority());
        task.setCompleted(taskDetails.isCompleted());
        return taskRepository.save(task);
    }

	@Override
    public void deleteTask(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Task not found"));
        
        taskRepository.delete(task);
    }

	@Override
    public List<Task> getTasksByUser(String username) {
       
        return taskRepository.findByUserName(username);
    }

	@Override
    public Task toggleTaskCompletion(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Task not found"));
       
        task.setCompleted(!task.isCompleted());
        return taskRepository.save(task);
    }

}
