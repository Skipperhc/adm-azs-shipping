package com.example.demo;

import jakarta.annotation.Nullable;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class FreteEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "O endereço não pode estar vazio")
    @Column(nullable = false, length = 100)
    private String address;

    @Positive(message = "O preço deve ser maior que zero")
    private Float price;

    @NotNull(message = "O id do cliente não pode estar vazio")
    @Column(nullable = false, length = 100)
    private Integer clientId;

    @Nullable
    private Float height;

    @Nullable
    private Float width;

    @Nullable
    private Float length;

    @Nullable
    private Float weight;
}