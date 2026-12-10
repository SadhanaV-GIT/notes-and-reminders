
package com.example.notesandremainderspp.controller;

import com.example.notesandremainderspp.entity.Note;
import com.example.notesandremainderspp.entity.User;
import com.example.notesandremainderspp.repository.UserRepository;
import com.example.notesandremainderspp.services.NoteService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "http://localhost:5173")
public class NoteController {

    private final NoteService noteService;
    private final UserRepository userRepository;

    public NoteController(
            NoteService noteService,
            UserRepository userRepository) {
        this.noteService = noteService;
        this.userRepository = userRepository;
    }

    private User getUser(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));
    }

    @PostMapping
    public Note createNote(
            @RequestHeader("X-User-Id") Long userId,
            @RequestBody Note note) {
        note.setUser(getUser(userId));
        return noteService.saveNote(note, userId);
    }

    @GetMapping
    public List<Note> getAllNotes(
            @RequestHeader("X-User-Id") Long userId) {
        return noteService.getAllNotes(userId);
    }

    @GetMapping("/{id}")
    public Note getNoteById(
            @PathVariable Long id,
            @RequestHeader("X-User-Id") Long userId) {
        return noteService.getNoteById(id, userId);
    }

    @PutMapping("/{id}")
    public Note updateNote(
            @PathVariable Long id,
            @RequestHeader("X-User-Id") Long userId,
            @RequestBody Note note) {

        Note existingNote = noteService.getNoteById(id, userId);
        existingNote.setTitle(note.getTitle());
        existingNote.setContent(note.getContent());

        return noteService.saveNote(existingNote, userId);
    }

    @DeleteMapping("/{id}")
    public String deleteNote(
            @PathVariable Long id,
            @RequestHeader("X-User-Id") Long userId) {
        noteService.deleteNote(id, userId);
        return "Note deleted successfully";
    }
}
