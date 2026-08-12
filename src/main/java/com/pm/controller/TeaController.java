package com.pm.controller;

import com.pm.model.Tea;
import com.pm.service.TeaService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tea")
@CrossOrigin(origins = "*")
public class TeaController {

    private final TeaService teaService;

    // Inject TeaService through constructor
    public TeaController(TeaService teaService) {
        this.teaService = teaService;
    }

    // POST http://localhost:8080/api/tea - Post new tea
    @PostMapping
    public Tea postTea(@RequestBody Tea tea) {
        return teaService.postTea(tea);
    }

    // GET http://localhost:8080/api/tea - Get all tea posts
    @GetMapping
    public List<Tea> getAllTea() {
        return teaService.getAllTea();
    }
}