
package com.example.notesandremainderspp.services;

import com.example.notesandremainderspp.entity.Reminder;
import com.example.notesandremainderspp.repository.ReminderRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ReminderService {

    private final ReminderRepository reminderRepository;

    public ReminderService(ReminderRepository reminderRepository) {
        this.reminderRepository = reminderRepository;
    }

    // Create or update reminder
    public Reminder saveReminder(Reminder reminder, Long userId) {
        if (reminder.getUser() == null ||
                !reminder.getUser().getId().equals(userId)) {
            throw new RuntimeException("Invalid reminder owner");
        }

        return reminderRepository.save(reminder);
    }

    // Get reminders belonging to a user
    public List<Reminder> getAllReminders(Long userId) {
        return reminderRepository.findByUserId(userId);
    }

    // Get a particular user's reminder
    public Reminder getReminderById(Long id, Long userId) {
        return reminderRepository.findById(id)
                .filter(reminder ->
                        reminder.getUser().getId().equals(userId))
                .orElseThrow(() ->
                        new RuntimeException("Reminder not found"));
    }

    // Delete a particular user's reminder
    public void deleteReminder(Long id, Long userId) {
        Reminder reminder = getReminderById(id, userId);
        reminderRepository.delete(reminder);
    }
}
