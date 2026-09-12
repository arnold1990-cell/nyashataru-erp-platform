package com.qualisure.repository;

import com.qualisure.domain.ProfessionalRegulator;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProfessionalRegulatorRepository extends JpaRepository<ProfessionalRegulator, Long> {
    List<ProfessionalRegulator> findByCountryIso2CodeIgnoreCaseOrderByProfession(String code);
}
