package com.unou.infrastructure.persistence.repository;

import com.unou.infrastructure.persistence.entity.SampleJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface SampleJpaRepository extends JpaRepository<SampleJpaEntity, UUID> {
}
