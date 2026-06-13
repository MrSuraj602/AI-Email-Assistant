package com.MrEngineer.email.assistant;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/email")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class EmailGeneratorController {

    private final EmailGeneratorService service;

    @PostMapping("/generate")
    public ResponseEntity<String> generate(@RequestBody EmailRequest emailRequest){
        String response = service.generateEmailReply(emailRequest);

        return ResponseEntity.ok(response);

    }

}
