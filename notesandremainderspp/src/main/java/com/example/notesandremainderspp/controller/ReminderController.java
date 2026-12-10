
package com.example.notesandremainderspp.controller;

import com.example.notesandremainderspp.entity.Reminder;
import com.example.notesandremainderspp.entity.User;
import com.example.notesandremainderspp.repository.UserRepository;
import com.example.notesandremainderspp.services.ReminderService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reminders")
@CrossOrigin(origins = "http://localhost:5173")
public class ReminderController {

    private final ReminderService reminderService;
    private final UserRepository userRepository;

    public ReminderController(
            ReminderService reminderService,
            UserRepository userRepository) {
        this.reminderService = reminderService;
        this.userRepository = userRepository;
    }

    // Create reminder
    @PostMapping
    public Reminder createReminder(
            @RequestHeader("X-User-Id") Long userId,
            @RequestBody Reminder reminder) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        reminder.setUser(user);
        return reminderService.saveReminder(reminder, userId);
    }

    // Get all reminders belonging to a user
    @GetMapping
    public List<Reminder> getAllReminders(
            @RequestHeader("X-User-Id") Long userId) {
        return reminderService.getAllReminders(userId);
    }

    // Get reminder by ID
    @GetMapping("/{id}")
    public Reminder getReminderById(
            @PathVariable Long id,
            @RequestHeader("X-User-Id") Long userId) {
        return reminderService.getReminderById(id, userId);
    }

    // Update reminder
    @PutMapping("/{id}")
    public Reminder updateReminder(
            @PathVariable Long id,
            @RequestHeader("X-User-Id") Long userId,
            @RequestBody Reminder reminder) {

        Reminder existingReminder =
                reminderService.getReminderById(id, userId);

        existingReminder.setTitle(reminder.getTitle());
        existingReminder.setDescription(reminder.getDescription());
        existingReminder.setReminderDateTime(
                reminder.getReminderDateTime());
        existingReminder.setCompleted(reminder.isCompleted());

        return reminderService.saveReminder(existingReminder, userId);
    }

    // Delete reminder
    @DeleteMapping("/{id}")
    public String deleteReminder(
            @PathVariable Long id,
            @RequestHeader("X-User-Id") Long userId) {

        reminderService.deleteReminder(id, userId);
        return "Reminder deleted successfully";
    }
}
