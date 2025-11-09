package org.example.api;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    private final List<Feedback> storage = new ArrayList<>();
    private final AtomicLong ids = new AtomicLong(1);

    @GetMapping
    public ResponseEntity<List<Feedback>> list() {
        return ResponseEntity.ok(storage);
    }

    @PostMapping
    public ResponseEntity<Feedback> create(@Valid @RequestBody Feedback feedback) {
        feedback.setId(ids.getAndIncrement());
        storage.add(feedback);
        return ResponseEntity.created(URI.create("/api/feedback/" + feedback.getId()))
                .body(feedback);
    }
}
