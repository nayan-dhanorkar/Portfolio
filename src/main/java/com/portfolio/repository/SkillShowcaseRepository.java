package com.portfolio.repository;

import com.portfolio.model.SkillShowcase;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SkillShowcaseRepository extends JpaRepository<SkillShowcase, Long> {
}
