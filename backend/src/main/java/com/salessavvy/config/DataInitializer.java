package com.salessavvy.config;

import com.salessavvy.entity.Product;
import com.salessavvy.entity.Role;
import com.salessavvy.entity.User;
import com.salessavvy.repository.ProductRepository;
import com.salessavvy.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Bean
    CommandLineRunner seedData() {
        return args -> {
            if (userRepository.findByEmail("admin@salessavvy.com").isEmpty()) {
                userRepository.save(User.builder()
                        .name("Admin")
                        .email("admin@salessavvy.com")
                        .password(passwordEncoder.encode("Admin@123"))
                        .role(Role.ROLE_ADMIN)
                        .build());
            }

                    Set<String> existingNames = new HashSet<>(productRepository.findAll().stream()
                        .map(Product::getName)
                        .toList());

                    List<Product> productsWithoutImages = productRepository.findAll().stream()
                        .filter(product -> {
                            String imageUrl = product.getImageUrl();
                            return imageUrl == null || imageUrl.trim().isEmpty()
                                || imageUrl.contains("placeholder")
                                || imageUrl.contains("via.placeholder.com");
                        })
                        .toList();

                    if (!productsWithoutImages.isEmpty()) {
                        productRepository.deleteAll(productsWithoutImages);
                    }

                    List<Product> seedProducts = List.of(
                        Product.builder().name("Wireless Mouse").description("Ergonomic mouse with 2.4GHz receiver").price(new BigDecimal("29.99")).stock(120).category("Electronics").image("https://images.unsplash.com/photo-1527814050087-3793815479db").build(),
                        Product.builder().name("Mechanical Keyboard").description("RGB backlit mechanical keyboard").price(new BigDecimal("89.00")).stock(80).category("Electronics").image("https://images.unsplash.com/photo-1517336714739-489689fd1ca8").build(),
                        Product.builder().name("Running Shoes").description("Lightweight shoes for daily training").price(new BigDecimal("59.50")).stock(200).category("Fashion").image("https://images.unsplash.com/photo-1542291026-7eec264c27ff").build(),
                        Product.builder().name("Coffee Grinder").description("Precision burr grinder for coffee lovers").price(new BigDecimal("45.25")).stock(65).category("Home").image("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085").build(),
                        Product.builder().name("Bluetooth Headphones").description("Over-ear headphones with rich bass and ANC").price(new BigDecimal("129.99")).stock(95).category("Electronics").image("https://images.unsplash.com/photo-1518441902117-f0a4f87e31a2").build(),
                        Product.builder().name("Smart Watch").description("Fitness tracking watch with notifications").price(new BigDecimal("149.00")).stock(70).category("Electronics").image("https://images.unsplash.com/photo-1523275335684-37898b6baf30").build(),
                        Product.builder().name("Laptop Stand").description("Adjustable aluminum stand for laptops").price(new BigDecimal("39.90")).stock(140).category("Office").image("https://images.unsplash.com/photo-1517336714731-489689fd1ca8").build(),
                        Product.builder().name("Desk Lamp").description("Minimal LED lamp with warm lighting").price(new BigDecimal("24.75")).stock(110).category("Home").image("https://images.unsplash.com/photo-1507473885765-e6ed057f782c").build(),
                        Product.builder().name("Water Bottle").description("Insulated steel bottle, 750ml").price(new BigDecimal("18.50")).stock(300).category("Lifestyle").image("https://images.unsplash.com/photo-1523362628745-0c100150b504").build(),
                        Product.builder().name("Yoga Mat").description("Non-slip mat for home workouts").price(new BigDecimal("27.99")).stock(160).category("Fitness").image("https://images.unsplash.com/photo-1518611012118-696072aa579a").build(),
                        Product.builder().name("Backpack").description("Durable everyday backpack with laptop sleeve").price(new BigDecimal("54.00")).stock(130).category("Fashion").image("https://images.unsplash.com/photo-1521572267360-ee0c2909d518").build(),
                        Product.builder().name("Sunglasses").description("UV protection classic frame sunglasses").price(new BigDecimal("36.99")).stock(150).category("Fashion").image("https://images.unsplash.com/photo-1511499767150-a48a237f0083").build(),
                        Product.builder().name("Ceramic Mug Set").description("Set of 4 modern ceramic mugs").price(new BigDecimal("32.00")).stock(85).category("Home").image("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085").build(),
                        Product.builder().name("Air Fryer").description("Compact air fryer for quick meals").price(new BigDecimal("99.95")).stock(60).category("Kitchen").image("https://images.unsplash.com/photo-1585238342024-78d387f4a707").build(),
                        Product.builder().name("Espresso Cups").description("Double wall cups for espresso shots").price(new BigDecimal("16.25")).stock(180).category("Kitchen").image("https://images.unsplash.com/photo-1517649763962-0c623066013b").build(),
                        Product.builder().name("Notebook Set").description("Pack of premium ruled notebooks").price(new BigDecimal("14.99")).stock(250).category("Stationery").image("https://images.unsplash.com/photo-1516979187457-637abb4f9353").build(),
                        Product.builder().name("Pen Set").description("Smooth writing gel pen set").price(new BigDecimal("11.49")).stock(220).category("Stationery").image("https://images.unsplash.com/photo-1583485088034-697b5bc54ccd").build(),
                        Product.builder().name("Office Chair").description("Ergonomic mesh chair with lumbar support").price(new BigDecimal("219.00")).stock(40).category("Office").image("https://images.unsplash.com/photo-1505693416388-ac5ce068fe85").build(),
                        Product.builder().name("Monitor Light Bar").description("Screen-mounted light for eye comfort").price(new BigDecimal("48.00")).stock(90).category("Office").image("https://images.unsplash.com/photo-1519389950473-47ba0277781c").build(),
                        Product.builder().name("Gaming Mouse Pad").description("Extended RGB mouse pad").price(new BigDecimal("22.50")).stock(175).category("Gaming").image("https://images.unsplash.com/photo-1498050108023-c5249f4df085").build(),
                        Product.builder().name("USB-C Hub").description("Multiport hub with HDMI and USB 3.0").price(new BigDecimal("34.99")).stock(150).category("Electronics").image("https://images.unsplash.com/photo-1517336714731-489689fd1ca8").build(),
                        Product.builder().name("Portable SSD").description("Fast external SSD with 1TB capacity").price(new BigDecimal("119.99")).stock(75).category("Electronics").image("https://images.unsplash.com/photo-1591488320449-011701bb6704").build(),
                        Product.builder().name("Camera Tripod").description("Lightweight tripod for creators").price(new BigDecimal("41.20")).stock(80).category("Photography").image("https://images.unsplash.com/photo-1516035069371-29a1b244cc32").build(),
                        Product.builder().name("Ring Light").description("Dimmable ring light for video calls").price(new BigDecimal("58.75")).stock(100).category("Photography").image("https://images.unsplash.com/photo-1516035069371-29a1b244cc32").build(),
                        Product.builder().name("Trail Jacket").description("Water-resistant lightweight jacket").price(new BigDecimal("74.30")).stock(95).category("Fashion").image("https://images.unsplash.com/photo-1523398002811-999ca8dec234").build(),
                        Product.builder().name("Beanie Hat").description("Soft knit beanie for cool weather").price(new BigDecimal("19.20")).stock(210).category("Fashion").image("https://images.unsplash.com/photo-1523398002811-999ca8dec234").build(),
                        Product.builder().name("Skincare Set").description("Daily cleanser, serum, and moisturizer set").price(new BigDecimal("63.00")).stock(110).category("Beauty").image("https://images.unsplash.com/photo-1556228578-8c89e6adf883").build(),
                        Product.builder().name("Face Roller").description("Cooling jade roller for skin care routines").price(new BigDecimal("21.00")).stock(140).category("Beauty").image("https://images.unsplash.com/photo-1556228578-8c89e6adf883").build(),
                        Product.builder().name("Cookware Pan").description("Non-stick pan for daily cooking").price(new BigDecimal("52.15")).stock(70).category("Kitchen").image("https://images.unsplash.com/photo-1585238342024-78d387f4a707").build(),
                        Product.builder().name("Cutlery Set").description("Stainless steel 16-piece cutlery set").price(new BigDecimal("28.40")).stock(95).category("Kitchen").image("https://images.unsplash.com/photo-1504674900247-0877df9cc836").build(),
                        Product.builder().name("Throw Blanket").description("Soft woven blanket for the sofa").price(new BigDecimal("44.99")).stock(125).category("Home").image("https://images.unsplash.com/photo-1513694203232-719a280e022f").build(),
                        Product.builder().name("Candle Set").description("Aromatic candle trio for home decor").price(new BigDecimal("26.60")).stock(180).category("Home").image("https://images.unsplash.com/photo-1493666438817-866a91353ca9").build(),
                        Product.builder().name("Pet Bowl").description("Anti-slip pet food bowl").price(new BigDecimal("13.85")).stock(240).category("Pets").image("https://images.unsplash.com/photo-1517841905240-472988babdf9").build(),
                        Product.builder().name("Dog Leash").description("Durable padded dog leash").price(new BigDecimal("17.75")).stock(190).category("Pets").image("https://images.unsplash.com/photo-1517841905240-472988babdf9").build(),
                        Product.builder().name("Board Game").description("Strategy game for family nights").price(new BigDecimal("42.00")).stock(88).category("Entertainment").image("https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09").build(),
                        Product.builder().name("Puzzle Set").description("1000-piece landscape puzzle").price(new BigDecimal("23.95")).stock(150).category("Entertainment").image("https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09").build(),
                        Product.builder().name("Desk Organizer").description("Wooden tray organizer for accessories").price(new BigDecimal("31.45")).stock(170).category("Office").image("https://images.unsplash.com/photo-1524758631624-e2822e304c36").build(),
                        Product.builder().name("Reading Glasses").description("Lightweight blue-light reading glasses").price(new BigDecimal("29.40")).stock(130).category("Lifestyle").image("https://images.unsplash.com/photo-1508296695146-257a814070b4").build(),
                        Product.builder().name("Travel Pillow").description("Memory foam pillow for long trips").price(new BigDecimal("25.99")).stock(105).category("Travel").image("https://images.unsplash.com/photo-1507525428034-b723cf961d3e").build(),
                        Product.builder().name("Luggage Tag Set").description("Colorful luggage tags, pack of 5").price(new BigDecimal("12.49")).stock(260).category("Travel").image("https://images.unsplash.com/photo-1502920917128-1aa500764cbd").build(),
                        Product.builder().name("Thermos Flask").description("Vacuum flask keeps drinks hot or cold").price(new BigDecimal("33.10")).stock(145).category("Lifestyle").image("https://images.unsplash.com/photo-1523362628745-0c100150b504").build(),
                        Product.builder().name("Herb Planter").description("Indoor planter for kitchen herbs").price(new BigDecimal("27.35")).stock(115).category("Home").image("https://images.unsplash.com/photo-1465101046530-73398c7f28ca").build(),
                        Product.builder().name("LED Strip Lights").description("Ambient room lighting kit").price(new BigDecimal("19.95")).stock(200).category("Home").image("https://images.unsplash.com/photo-1516321318423-f06f85e504b3").build(),
                        Product.builder().name("Cycling Gloves").description("Breathable padded gloves for cycling").price(new BigDecimal("22.25")).stock(130).category("Sports").image("https://images.unsplash.com/photo-1517649763962-0c623066013b").build()
                    ).stream().peek(product -> {
                        if (product.getGender() == null || product.getGender().isBlank()) {
                            product.setGender("unisex");
                        }
                        if (product.getRating() == null) {
                            product.setRating(4.5);
                        }
                    }).toList();

                    List<Product> missingProducts = seedProducts.stream()
                        .filter(product -> !existingNames.contains(product.getName()))
                        .toList();

                    if (!missingProducts.isEmpty()) {
                    productRepository.saveAll(missingProducts);
                    }
        };
    }
}

