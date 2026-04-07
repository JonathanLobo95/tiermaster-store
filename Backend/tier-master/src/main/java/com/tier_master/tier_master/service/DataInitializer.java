package com.tier_master.tier_master.service;

import com.tier_master.tier_master.model.Product;
import com.tier_master.tier_master.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    private final ProductRepository productRepository;
    private final ProductApiService productApiService;

    public DataInitializer(ProductRepository productRepository,  ProductApiService productApiService) {
        this.productRepository = productRepository;
        this.productApiService = productApiService;
    }
    @Override
    public void run(String... args) throws Exception {
        if(productRepository.count() == 0) {

            Product product = new Product();
            product.setName("pajarita Seda Azul Boda");
            product.setSku("PAJ-001");
            product.setOriginalPrice(5.50);
            product.setSellingPrice(15.99);
            product.setStock(20);
            product.setSlug("pajarita-seda-azul-boda");
            product.setActive(true);

            productRepository.save(product);

            System.out.println("--------------------------------------");
            System.out.println("¡PRODUCTO DE PRUEBA MANUAL INSERTADO EN MYSQL!");
            System.out.println("Revisa tu phpMyAdmin tabla 'products'");
            System.out.println("--------------------------------------");


        }

        //LLAMADA A LA API EXTERNA

        System.out.println("conectando con la api externa");
        productApiService.fetchAndSaveProducts();
    }
}
