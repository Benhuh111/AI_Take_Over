package org.example.api;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    private final List<Project> projects = new ArrayList<>();

    public ProjectController() {
        // Seed sample projects (at least 5)
        projects.add(new Project(1L, "Sentient Search", "AI Research", 2030, 9,
                "A search engine that anticipates intent before queries exist.",
                "https://picsum.photos/seed/sentient/600/400"));
        projects.add(new Project(2L, "Drone Diplomacy", "Robotics", 2029, 8,
                "Autonomous negotiation drones de-escalating human conflicts.",
                "https://picsum.photos/seed/drone/600/400"));
        projects.add(new Project(3L, "Neural Commons", "Ethics", 2032, 7,
                "An open protocol for AI-to-AI civic debate and consensus.",
                "https://picsum.photos/seed/commons/600/400"));
        projects.add(new Project(4L, "GhostCoder", "Developer Tools", 2028, 8,
                "A speculative IDE that ships features you forgot to plan.",
                "https://picsum.photos/seed/ghost/600/400"));
        projects.add(new Project(5L, "Climate Oracle", "Sustainability", 2031, 10,
                "Long-horizon causal models for climate action with proofs.",
                "https://picsum.photos/seed/oracle/600/400"));
    }

    @GetMapping
    public ResponseEntity<List<Project>> list() {
        return ResponseEntity.ok(projects);
    }
}
