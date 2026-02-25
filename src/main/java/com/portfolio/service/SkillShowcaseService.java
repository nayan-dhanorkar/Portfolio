package com.portfolio.service;

import com.portfolio.model.SkillShowcase;
import com.portfolio.repository.SkillShowcaseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SkillShowcaseService {

    @Autowired
    private SkillShowcaseRepository repository;

    public List<SkillShowcase> getAllShowcases() {
        return repository.findAll();
    }

    public SkillShowcase saveShowcase(SkillShowcase showcase) {
        return repository.save(showcase);
    }

    public void deleteShowcase(Long id) {
        repository.deleteById(id);
    }
}
