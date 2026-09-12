package com.qualisure.repository;

import com.qualisure.domain.Institution;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InstitutionRepository extends JpaRepository<Institution, Long> {
    List<Institution> findTop25ByLegalNameContainingIgnoreCaseOrAliasesContainingIgnoreCase(String legalName, String aliases);
    List<Institution> findByCountryIso2CodeIgnoreCaseAndLegalNameContainingIgnoreCase(String countryCode, String legalName);
}
