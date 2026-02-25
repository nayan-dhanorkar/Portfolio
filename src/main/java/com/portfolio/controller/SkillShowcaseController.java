package com.portfolio.controller;

import com.portfolio.model.SkillShowcase;
import com.portfolio.service.SkillShowcaseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class SkillShowcaseController {

    @Autowired
    private SkillShowcaseService service;

    @GetMapping("/public/showcase")
    public List<SkillShowcase> getAllShowcases() {
        return service.getAllShowcases();
    }

    @PostMapping("/admin/showcase")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<SkillShowcase> addShowcase(@RequestBody SkillShowcase showcase) {
        return ResponseEntity.ok(service.saveShowcase(showcase));
    }

    @DeleteMapping("/admin/showcase/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteShowcase(@PathVariable Long id) {
        service.deleteShowcase(id);
        return ResponseEntity.ok("Deleted successfully");
    }
}
