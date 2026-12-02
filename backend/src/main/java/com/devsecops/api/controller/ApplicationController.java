package com.devsecops.api.controller;

import com.devsecops.api.entity.ApplicationRecord;
import com.devsecops.api.service.ApplicationService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService service;

    public ApplicationController(ApplicationService service) {
        this.service = service;
    }

    // CREATE: Add a new application
    @PostMapping
    public ApplicationRecord createApplication(
            @RequestBody ApplicationRecord application) {
        return service.createApplication(application);
    }

    // READ: Get all applications
    @GetMapping
    public List<ApplicationRecord> getAllApplications() {
        return service.getAllApplications();
    }

    // READ: Get application by ID
    @GetMapping("/{id}")
    public ApplicationRecord getApplicationById(@PathVariable Long id) {
        return service.getApplicationById(id);
    }

    // UPDATE: Update application by ID
    @PutMapping("/{id}")
    public ApplicationRecord updateApplication(
            @PathVariable Long id,
            @RequestBody ApplicationRecord application) {
        return service.updateApplication(id, application);
    }

    // DELETE: Delete application by ID
    @DeleteMapping("/{id}")
    public String deleteApplication(@PathVariable Long id) {
        service.deleteApplication(id);
        return "Application deleted successfully";
    }
}
