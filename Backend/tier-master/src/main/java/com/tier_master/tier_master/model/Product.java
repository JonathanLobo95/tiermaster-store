package com.tier_master.tier_master.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "products")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonProperty("title")
    private String name;

    private String sku;

    @JsonProperty("price")
    private Double originalPrice;

    private Double sellingPrice;

    private Integer stock;

    @JsonProperty("description")
    @Column(length = 2000)
    private String slug;



    @JsonProperty("image") // Añade este campo para traer la foto de la API
    private String imageUrl;

    private Boolean active = true;



}
