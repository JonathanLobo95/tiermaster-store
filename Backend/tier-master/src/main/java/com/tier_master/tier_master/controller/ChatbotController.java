package com.tier_master.tier_master.controller;

import com.tier_master.tier_master.model.Product;
import com.tier_master.tier_master.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bot")
@CrossOrigin(origins = "http://localhost:3000")
public class ChatbotController {

    @Autowired
    private ProductRepository productRepository;

    @PostMapping("/message")
    public ResponseEntity<Map<String, String>> getResponse(@RequestBody Map<String, String> payload) {
        String userMsg = payload.get("message").toLowerCase();
        String botResponse;

        // 1. Lógica de búsqueda avanzada
        if (userMsg.contains("tienes") || userMsg.contains("busco") || userMsg.contains("precio")) {
            String keyword = userMsg.replaceAll(".*(tienes|busco|precio de|precio del|precio)\\s+", "").trim();

            List<Product> foundProducts = productRepository.findByNameContainingIgnoreCase(keyword);

            if (!foundProducts.isEmpty()) {
                Product p = foundProducts.get(0);
                botResponse = String.format(
                        "¡Claro! Tenemos el '%s' a $%s. Si quieres verlo a detalle, búscalo en la sección de productos. ¿Te gustaría saber algo más sobre esta pieza?",
                        p.getName(), p.getSellingPrice()
                );
            } else {
                botResponse = "No encuentro '" + keyword + "' actualmente. ¿Quizás lo conoces por otro nombre? Tenemos stock en joyería y accesorios.";
            }
        }
        // 2. Lógica de confirmación de compra
        else if (userMsg.contains("comprar") || userMsg.contains("quiero") || userMsg.contains("añadir")) {
            botResponse = "Para comprar, simplemente haz clic en la foto del producto que te guste y presiona 'Añadir al carrito'. ¡Es muy fácil!";
        }
        // 3. Respuestas generales
        else if (userMsg.contains("hola")) {
            botResponse = "¡Hola! Soy el asistente inteligente de Tier Master. Puedo decirte si tenemos un producto en stock y su precio. ¿Qué buscas hoy?";
        } else {
            botResponse = "Entendido. Si tienes dudas sobre pagos, envíos o disponibilidad de stock, aquí estoy para ayudarte.";
        }

        return ResponseEntity.ok(Map.of("reply", botResponse));
    }
}