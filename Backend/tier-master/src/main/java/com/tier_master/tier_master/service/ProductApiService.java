package com.tier_master.tier_master.service;


import com.tier_master.tier_master.model.Product;
import com.tier_master.tier_master.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;

@Service
public class ProductApiService {

    private final WebClient webClient;
    private final ProductRepository productRepository;

    public ProductApiService(WebClient webClient, ProductRepository productRepository) {
        this.webClient = webClient;
        this.productRepository = productRepository;
    }

    /*public void fetchAndSaveProducts() {
        Product apiProduct = new Product();
        apiProduct.setName("Gemelos de botón");
        apiProduct.setSku("GEMELO-001");
        apiProduct.setOriginalPrice(2.99);
        apiProduct.setSellingPrice(4.99);
        apiProduct.setStock(7);
        apiProduct.setSlug("gemelo-camisa-boton");
        apiProduct.setActive(true);

     */

    public void fetchAndSaveProducts() {
        System.out.println("conectando a la API externa");
        try {
            List<Product> products = webClient.get()
                    .uri("https://fakestoreapi.com/products")
                    .retrieve()
                    .bodyToFlux(Product.class)
                    .map(p -> {

                        p.setId(null);
                        p.setSku("API-" + (p.getSku() != null ? p.getSku() : Math.random()));
                        // Evitamos ID fijos para que MySQL asigne los suyos
                        p.setId(null);
                        if (p.getOriginalPrice() != null) {
                            p.setOriginalPrice(p.getOriginalPrice() * 1.2);
                        }
                        p.setStock(10);
                        p.setActive(true);
                        return p;
                    })

                    .collectList()
                    .block();

            if (products != null) {
                productRepository.saveAll(products);
                System.out.println("!" + products.size() + "Productos cargados correctamente ");
            }
        } catch (Exception e) {
            System.out.println("Error al cargar los productos" + e.getMessage());

        }
    }
}





