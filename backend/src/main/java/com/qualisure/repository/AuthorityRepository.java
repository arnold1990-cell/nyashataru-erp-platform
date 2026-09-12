package com.qualisure.repository;

import com.qualisure.domain.Authority;
import com.qualisure.domain.Country;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface AuthorityRepository extends JpaRepository<Authority, Long> {
    List<Authority> findByCountryIso2CodeIgnoreCaseOrderByName(String code);
    Optional<Authority> findFirstByCountryAndShortNameIgnoreCase(Country country, String shortName);
}
