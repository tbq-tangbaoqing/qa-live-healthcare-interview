package com.leansofx.qaserviceuser.repository;

import com.leansofx.qaserviceuser.entity.DoctorEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DoctorRepository extends JpaRepository<DoctorEntity, String> {
}
