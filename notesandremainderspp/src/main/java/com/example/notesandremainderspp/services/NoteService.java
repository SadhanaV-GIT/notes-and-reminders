
package com.example.notesandremainderspp.services;

import com.example.notesandremainderspp.entity.Note;
import com.example.notesandremainderspp.repository.NoteRepository;

import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;

@Service
public class NoteService {

    private final NoteRepository noteRepository;

    private final HttpClient httpClient = HttpClient.newHttpClient();

    public NoteService(NoteRepository noteRepository) {
        this.noteRepository = noteRepository;
    }

    // Synchronize the user's latest notes with the Python RAG service
    private void syncNotesWithAI(Long userId) {
        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(
                            "http://localhost:8001/ingest-notes/" + userId))
                    .timeout(Duration.ofSeconds(60))
                    .POST(HttpRequest.BodyPublishers.noBody())
                    .build();

            HttpResponse<String> response = httpClient.send(
                    request,
                    HttpResponse.BodyHandlers.ofString()
            );

            if (response.statusCode() == 200) {
                System.out.println(
                        "Notes synchronized with AI successfully!"
                );
            } else {
                System.out.println(
                        "AI synchronization failed: " + response.body()
                );
            }

        } catch (Exception e) {
            System.out.println(
                    "AI service unavailable: " + e.getMessage()
            );
        }
    }

    // Create or update note
    public Note saveNote(Note note, Long userId) {
        Note savedNote = noteRepository.save(note);

        syncNotesWithAI(userId);

        return savedNote;
    }

    // Get all notes belonging to a user
    public List<Note> getAllNotes(Long userId) {
        return noteRepository.findByUserId(userId);
    }

    // Get a particular user's note
    public Note getNoteById(Long id, Long userId) {
        return noteRepository.findById(id)
                .filter(note -> note.getUser().getId().equals(userId))
                .orElseThrow(() ->
                        new RuntimeException("Note not found"));
    }

    // Delete a note and synchronize AI data
    public void deleteNote(Long id, Long userId) {
        Note note = getNoteById(id, userId);

        noteRepository.delete(note);

        syncNotesWithAI(userId);
    }
}
