package com.pm.service;

import com.pm.model.Tea;
import com.pm.repository.TeaRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TeaService {

    private final TeaRepository teaRepository;

    // Constructor Injection (Spring automatically injects TeaRepository)
    public TeaService(TeaRepository teaRepository) {
        this.teaRepository = teaRepository;
    }

    // Save a new tea post into MySQL
    public Tea postTea(Tea tea) {
        return teaRepository.save(tea);
    }

    // Fetch all tea posts ordered by newest first
    public List<Tea> getAllTea() {
        return teaRepository.findAllByOrderByCreatedAtDesc();
    }
}