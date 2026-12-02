package com.devsecops.api.service;

import com.devsecops.api.entity.ApplicationRecord;
import com.devsecops.api.repository.ApplicationRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository repository;

    public ApplicationService(ApplicationRepository repository) {
        this.repository = repository;
    }

    // CREATE: Save a new application
    public ApplicationRecord createApplication(ApplicationRecord application) {
        return repository.save(application);
    }

    // READ: Get all applications
    public List<ApplicationRecord> getAllApplications() {
        return repository.findAll();
    }

    // READ: Get an application by ID
    public ApplicationRecord getApplicationById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Application not found with ID: " + id));
    }

    // UPDATE: Update an existing application
    public ApplicationRecord updateApplication(
            Long id, ApplicationRecord updatedApplication) {

        ApplicationRecord existing = getApplicationById(id);

        existing.setName(updatedApplication.getName());
        existing.setDescription(updatedApplication.getDescription());
        existing.setStatus(updatedApplication.getStatus());

        return repository.save(existing);
    }

    // DELETE: Delete an application by ID
    public void deleteApplication(Long id) {
        repository.deleteById(id);
    }
}
