package com.example.demo;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.PagingAndSortingRepository;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface FreteRepository extends JpaRepository<FreteEntity, Long>, PagingAndSortingRepository<FreteEntity, Long> {
    @Query("SELECT f FROM FreteEntity f WHERE LOWER(f.address) LIKE LOWER(CONCAT('%', :text, '%')) OR str(f.price) LIKE CONCAT('%', :text, '%') OR str(f.clientId) LIKE CONCAT('%', :text, '%') OR str(f.height) LIKE CONCAT('%', :text, '%') OR str(f.width) LIKE CONCAT('%', :text, '%') OR str(f.length) LIKE CONCAT('%', :text, '%') OR str(f.weight) LIKE CONCAT('%', :text, '%')")
    Page<List<FreteEntity>> searchAllFields(Pageable pageable, @Param("text") String text);

}
