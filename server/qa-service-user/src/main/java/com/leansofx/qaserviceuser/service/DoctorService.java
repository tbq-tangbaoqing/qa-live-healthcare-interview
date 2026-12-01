package com.leansofx.qaserviceuser.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.leansofx.qaserviceuser.dto.DoctorResponse;
import com.leansofx.qaserviceuser.entity.DoctorEntity;
import com.leansofx.qaserviceuser.repository.DoctorRepository;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;
    private final ObjectMapper objectMapper;

    public DoctorService(DoctorRepository doctorRepository, ObjectMapper objectMapper) {
        this.doctorRepository = doctorRepository;
        this.objectMapper = objectMapper;
    }

    public List<DoctorResponse> listDoctors() {
        return doctorRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    private DoctorResponse toResponse(DoctorEntity entity) {
        DoctorResponse response = new DoctorResponse();
        response.setId(entity.getId());
        response.setUsername(entity.getUsername());
        response.setName(entity.getName());
        response.setTitle(entity.getTitle());
        response.setDepartment(entity.getDepartment());
        response.setAvatar(entity.getAvatar());
        response.setExperience(entity.getExperience());
        response.setIsActive(entity.getIsActive());
        response.setSpecialties(parseSpecialties(entity.getSpecialties()));
        return response;
    }

    private List<String> parseSpecialties(String raw) {
        if (raw == null || raw.isBlank()) {
            return Collections.emptyList();
        }
        try {
            return objectMapper.readValue(raw, new TypeReference<List<String>>() {});
        } catch (Exception ex) {
            return Collections.emptyList();
        }
    }
}
