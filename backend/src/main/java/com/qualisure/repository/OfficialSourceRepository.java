package com.qualisure.repository;

import com.qualisure.domain.OfficialSource;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface OfficialSourceRepository extends JpaRepository<OfficialSource, Long> {
    List<OfficialSource> findByCountryIso2CodeIgnoreCaseOrderByTitle(String code);
    Optional<OfficialSource> findFirstByAuthorityId(Long authorityId);
}
