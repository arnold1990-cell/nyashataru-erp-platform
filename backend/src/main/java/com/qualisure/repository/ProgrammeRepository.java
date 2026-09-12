package com.qualisure.repository;

import com.qualisure.domain.Programme;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProgrammeRepository extends JpaRepository<Programme, Long> {
    List<Programme> findByInstitutionId(Long institutionId);
    List<Programme> findTop25ByNameContainingIgnoreCase(String name);
    List<Programme> findByInstitutionCountryIso2CodeIgnoreCaseAndNameContainingIgnoreCase(String countryCode, String name);
}
