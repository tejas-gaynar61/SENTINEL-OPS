package com.devsecops.api.repository;

import com.devsecops.api.entity.ApplicationRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApplicationRepository
        extends JpaRepository<ApplicationRecord, Long> {
}
