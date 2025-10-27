package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Example;
import org.springframework.data.domain.ExampleMatcher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.config.EnableSpringDataWebSupport;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/frete")
public class FreteController {

    @Autowired
    private FreteRepository freteRepository;

    @PostMapping
    public FreteEntity createFrete(@RequestBody FreteEntity freteEntity) {
        return freteRepository.save(freteEntity);
    }

    @GetMapping
    public List<FreteEntity> getAllFretes() {
        return freteRepository.findAll();
    }

    @GetMapping("/count")
    public Long getTotalCount() {
        return freteRepository.count();
    }

    @GetMapping("/{id}")
    public FreteEntity getFreteById(@PathVariable Long id) {
        return freteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Frete não encontrado"));
    }

    @GetMapping("/allfields")
    public Page<List<FreteEntity>> getFreteByString(Pageable pageable, @RequestParam("search") String searchText) {
        return freteRepository.searchAllFields(pageable, searchText);
    }

    @PutMapping("/{id}")
    public FreteEntity updateFrete(@PathVariable Long id, @RequestBody FreteEntity freteEntityDetails) {
        FreteEntity freteEntity = freteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Frete não encontrado"));

        freteEntity.setAddress(freteEntityDetails.getAddress());
        freteEntity.setPrice(freteEntityDetails.getPrice());
        freteEntity.setHeight(freteEntityDetails.getHeight());
        freteEntity.setLength(freteEntityDetails.getLength());
        freteEntity.setWeight(freteEntityDetails.getWeight());
        freteEntity.setWidth(freteEntityDetails.getWidth());
        freteEntity.setClientId(freteEntityDetails.getClientId());

        return freteRepository.save(freteEntity);
    }

    @DeleteMapping("/{id}")
    public Long deleteFrete(@PathVariable Long id) {
        freteRepository.deleteById(id);
        return id;
    }

}