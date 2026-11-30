package com.leansofx.qaserviceuser.service;

import com.leansofx.qaserviceuser.dto.PatientResponse;
import com.leansofx.qaserviceuser.entity.PatientEntity;
import com.leansofx.qaserviceuser.repository.PatientRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    public Optional<PatientResponse> login(String username, String password) {
        return patientRepository.findByUsername(username)
                .filter(patient -> password != null && password.equals(patient.getPassword()))
                .map(this::toResponse);
    }

    private PatientResponse toResponse(PatientEntity entity) {
        PatientResponse response = new PatientResponse();
        response.setId(entity.getId());
        response.setUsername(entity.getUsername());
        response.setName(entity.getName());
        response.setBirthday(entity.getBirthday());
        response.setPhone(entity.getPhone());
        response.setGender(entity.getGender());
        return response;
    }
}
