-- Seed data for Sales Savvy - Auto-loaded by Spring Boot

-- Electronics (50 items)
INSERT IGNORE INTO products (name, category, price, description, stock, image_url, rating) VALUES
('iPhone 15 Pro', 'Electronics', 999.99, 'Latest Apple smartphone', 50, 'https://images.unsplash.com/photo-1592286927505-1def25115558?auto=format&fit=crop&w=600&q=80', 4.8),
('Samsung Galaxy S24', 'Electronics', 899.99, 'Premium Android phone', 45, 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?auto=format&fit=crop&w=600&q=80', 4.7),
('MacBook Pro', 'Electronics', 1999.99, 'Professional laptop', 20, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80', 4.9),
('iPad Air', 'Electronics', 599.99, 'Tablet device', 35, 'https://images.unsplash.com/photo-1601601365372-10a77dbde0ae?auto=format&fit=crop&w=600&q=80', 4.7),
('Sony Headphones', 'Electronics', 399.99, 'Noise-canceling', 60, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80', 4.8),
('AirPods Pro', 'Electronics', 249.99, 'Wireless earbuds', 80, 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?auto=format&fit=crop&w=600&q=80', 4.7),
('Galaxy Watch', 'Electronics', 299.99, 'Smartwatch', 40, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80', 4.6),
('Apple Watch', 'Electronics', 399.99, 'Premium watch', 55, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80', 4.8),
('DJI Drone', 'Electronics', 749.99, 'Camera drone', 25, 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80', 4.7),
('Canon Camera', 'Electronics', 2499.99, 'Pro camera', 15, 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?auto=format&fit=crop&w=600&q=80', 4.9),
('LG TV 55 inch', 'Electronics', 1299.99, 'OLED TV', 30, 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80', 4.8),
('PlayStation 5', 'Electronics', 499.99, 'Gaming console', 70, 'https://images.unsplash.com/photo-1614613535308-eb5fbd8f2c16?auto=format&fit=crop&w=600&q=80', 4.8),
('Xbox Series X', 'Electronics', 499.99, 'Gaming console', 65, 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=600&q=80', 4.7),
('Nintendo Switch', 'Electronics', 349.99, 'Gaming device', 75, 'https://images.unsplash.com/photo-1575258505277-081d74f90220?auto=format&fit=crop&w=600&q=80', 4.7),
('Google Pixel 8', 'Electronics', 799.99, 'Smartphone', 50, 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80', 4.7),
('OnePlus 12', 'Electronics', 729.99, 'Fast phone', 40, 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?auto=format&fit=crop&w=600&q=80', 4.6),
('Xiaomi 14', 'Electronics', 649.99, 'Premium phone', 35, 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?auto=format&fit=crop&w=600&q=80', 4.6),
('Surface Pro', 'Electronics', 1299.99, 'Tablet hybrid', 20, 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80', 4.7),
('Dell XPS 15', 'Electronics', 1499.99, 'Creator laptop', 25, 'https://images.unsplash.com/photo-1588872657840-790ff3bde172?auto=format&fit=crop&w=600&q=80', 4.8),
('HP Spectre', 'Electronics', 1099.99, 'Convertible laptop', 30, 'https://images.unsplash.com/photo-1559163853-a78c21ef8f7c?auto=format&fit=crop&w=600&q=80', 4.6),
('ASUS ROG Gaming', 'Electronics', 1799.99, 'Gaming laptop', 22, 'https://images.unsplash.com/photo-1588872657840-790ff3bde172?auto=format&fit=crop&w=600&q=80', 4.8),
('Amazon Echo', 'Electronics', 49.99, 'Smart speaker', 100, 'https://images.unsplash.com/photo-1589003200312-454e5b306840?auto=format&fit=crop&w=600&q=80', 4.5),
('Google Home Mini', 'Electronics', 49.99, 'Smart speaker', 95, 'https://images.unsplash.com/photo-1589003200312-454e5b306840?auto=format&fit=crop&w=600&q=80', 4.4),
('Nest Thermostat', 'Electronics', 249.99, 'Smart thermostat', 40, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80', 4.7),
('Ring Doorbell', 'Electronics', 99.99, 'Video doorbell', 55, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80', 4.6),
('Apple HomePod', 'Electronics', 299.99, 'Smart speaker', 35, 'https://images.unsplash.com/photo-1589003200312-454e5b306840?auto=format&fit=crop&w=600&q=80', 4.5),
('Sonos Arc', 'Electronics', 799.99, 'Soundbar', 28, 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?auto=format&fit=crop&w=600&q=80', 4.8),
('Bose QC45', 'Electronics', 379.99, 'Headphones', 50, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80', 4.7),
('JBL Flip 6', 'Electronics', 129.99, 'Speaker', 80, 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?auto=format&fit=crop&w=600&q=80', 4.6),
('Anker PowerBank', 'Electronics', 39.99, 'Charger', 120, 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80', 4.7),
('GoPro Hero', 'Electronics', 499.99, 'Action camera', 45, 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?auto=format&fit=crop&w=600&q=80', 4.8),
('Meta Quest 3', 'Electronics', 499.99, 'VR headset', 35, 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80', 4.6),
('Steam Deck', 'Electronics', 649.99, 'Portable PC', 30, 'https://images.unsplash.com/photo-1538481143235-a9d929be7e0f?auto=format&fit=crop&w=600&q=80', 4.7),
('Oculus Rift', 'Electronics', 399.99, 'VR headset', 25, 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80', 4.5),
('Logitech Mouse', 'Electronics', 99.99, 'Wireless mouse', 70, 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80', 4.8),
('Corsair Keyboard', 'Electronics', 199.99, 'Gaming keyboard', 45, 'https://images.unsplash.com/photo-1587829191301-11db59a44f6b?auto=format&fit=crop&w=600&q=80', 4.7),
('BenQ Monitor', 'Electronics', 349.99, 'Monitor', 35, 'https://images.unsplash.com/photo-1593642532907-969b696bc9b8?auto=format&fit=crop&w=600&q=80', 4.7),
('LG Ultrawide', 'Electronics', 599.99, 'Monitor', 20, 'https://images.unsplash.com/photo-1593642532907-969b696bc9b8?auto=format&fit=crop&w=600&q=80', 4.8),
('Samsung SSD', 'Electronics', 199.99, 'Storage', 60, 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80', 4.8),
('WD Black SSD', 'Electronics', 179.99, 'Storage', 55, 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80', 4.7),
('Corsair DDR5', 'Electronics', 249.99, 'RAM', 50, 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80', 4.7),
('NVIDIA RTX 4090', 'Electronics', 1699.99, 'Graphics card', 15, 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80', 4.9),
('AMD Ryzen 9', 'Electronics', 699.99, 'Processor', 25, 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80', 4.8),
('Intel Core i9', 'Electronics', 689.99, 'Processor', 30, 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80', 4.7),
('NZXT Case', 'Electronics', 99.99, 'PC case', 40, 'https://images.unsplash.com/photo-1587829191301-11db59a44f6b?auto=format&fit=crop&w=600&q=80', 4.6),
('Corsair Cooler', 'Electronics', 149.99, 'Liquid cooler', 35, 'https://images.unsplash.com/photo-1587829191301-11db59a44f6b?auto=format&fit=crop&w=600&q=80', 4.7),
('Seagate HDD', 'Electronics', 89.99, 'Hard drive', 70, 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80', 4.5),
('Cable Kit', 'Electronics', 29.99, 'Cables', 90, 'https://images.unsplash.com/photo-1606933248051-5ce98e4e90b0?auto=format&fit=crop&w=600&q=80', 4.4),
('RGB LED Lights', 'Electronics', 34.99, 'LED strips', 85, 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=600&q=80', 4.5);

-- Clothing (50 items)
INSERT IGNORE INTO products (name, category, price, description, stock, image_url, rating) VALUES
('Blue Denim Jeans', 'Clothing', 49.99, 'Classic denim', 80, 'https://images.unsplash.com/photo-1542272604-787c62d465d1?auto=format&fit=crop&w=600&q=80', 4.6),
('White T-Shirt', 'Clothing', 19.99, 'Cotton tee', 120, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80', 4.5),
('Black Blazer', 'Clothing', 129.99, 'Professional', 40, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80', 4.7),
('Summer Dress', 'Clothing', 59.99, 'Light dress', 60, 'https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?auto=format&fit=crop&w=600&q=80', 4.6),
('Leather Jacket', 'Clothing', 199.99, 'Black jacket', 35, 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?auto=format&fit=crop&w=600&q=80', 4.8),
('Yoga Pants', 'Clothing', 79.99, 'Comfortable', 85, 'https://images.unsplash.com/photo-1506629082847-11d82b20c87c?auto=format&fit=crop&w=600&q=80', 4.7),
('Hoodie', 'Clothing', 49.99, 'Sweatshirt', 95, 'https://images.unsplash.com/photo-1556821552-7f41c5d440db?auto=format&fit=crop&w=600&q=80', 4.6),
('Polo Shirt', 'Clothing', 39.99, 'Classic shirt', 100, 'https://images.unsplash.com/photo-1596172474987-6baae8d5dd9b?auto=format&fit=crop&w=600&q=80', 4.5),
('Swim Trunks', 'Clothing', 44.99, 'Beach wear', 70, 'https://images.unsplash.com/photo-1561622905-f4a6b8dbfbf7?auto=format&fit=crop&w=600&q=80', 4.4),
('Tank Top', 'Clothing', 24.99, 'Summer top', 110, 'https://images.unsplash.com/photo-1496747611176-4edde16ada9e?auto=format&fit=crop&w=600&q=80', 4.4),
('Shorts', 'Clothing', 34.99, 'Casual', 90, 'https://images.unsplash.com/photo-1506629082847-11d82b20c87c?auto=format&fit=crop&w=600&q=80', 4.5),
('Dress Pants', 'Clothing', 89.99, 'Formal', 50, 'https://images.unsplash.com/photo-1542272604-787c62d465d1?auto=format&fit=crop&w=600&q=80', 4.7),
('Cardigan', 'Clothing', 69.99, 'Sweater', 65, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80', 4.6),
('Long Sleeve', 'Clothing', 44.99, 'Shirt', 85, 'https://images.unsplash.com/photo-1596172474987-6baae8d5dd9b?auto=format&fit=crop&w=600&q=80', 4.5),
('Turtleneck', 'Clothing', 54.99, 'Winter', 60, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80', 4.6),
('V-Neck Sweater', 'Clothing', 59.99, 'Casual', 75, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80', 4.6),
('Cargo Pants', 'Clothing', 64.99, 'Utility', 70, 'https://images.unsplash.com/photo-1542272604-787c62d465d1?auto=format&fit=crop&w=600&q=80', 4.5),
('Striped Shirt', 'Clothing', 39.99, 'Pattern', 90, 'https://images.unsplash.com/photo-1596172474987-6baae8d5dd9b?auto=format&fit=crop&w=600&q=80', 4.5),
('Floral Blouse', 'Clothing', 49.99, 'Flower print', 65, 'https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?auto=format&fit=crop&w=600&q=80', 4.6),
('Denim Shirt', 'Clothing', 59.99, 'Jean shirt', 70, 'https://images.unsplash.com/photo-1596172474987-6baae8d5dd9b?auto=format&fit=crop&w=600&q=80', 4.5),
('Linen Pants', 'Clothing', 69.99, 'Breathable', 55, 'https://images.unsplash.com/photo-1542272604-787c62d465d1?auto=format&fit=crop&w=600&q=80', 4.6),
('Khaki Chinos', 'Clothing', 54.99, 'Neutral', 85, 'https://images.unsplash.com/photo-1542272604-787c62d465d1?auto=format&fit=crop&w=600&q=80', 4.5),
('Black Skirt', 'Clothing', 44.99, 'Elegant', 70, 'https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?auto=format&fit=crop&w=600&q=80', 4.6),
('Denim Shorts', 'Clothing', 39.99, 'Jean shorts', 95, 'https://images.unsplash.com/photo-1506629082847-11d82b20c87c?auto=format&fit=crop&w=600&q=80', 4.5),
('Leather Pants', 'Clothing', 129.99, 'Statement', 40, 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?auto=format&fit=crop&w=600&q=80', 4.7),
('Graphic T-Shirt', 'Clothing', 29.99, 'Printed', 100, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80', 4.5),
('Cropped Top', 'Clothing', 34.99, 'Trendy', 80, 'https://images.unsplash.com/photo-1496747611176-4edde16ada9e?auto=format&fit=crop&w=600&q=80', 4.5),
('Button-Up Shirt', 'Clothing', 49.99, 'Classic', 85, 'https://images.unsplash.com/photo-1596172474987-6baae8d5dd9b?auto=format&fit=crop&w=600&q=80', 4.6),
('Dungarees', 'Clothing', 84.99, 'Overall', 45, 'https://images.unsplash.com/photo-1542272604-787c62d465d1?auto=format&fit=crop&w=600&q=80', 4.6),
('Leggings', 'Clothing', 39.99, 'Fitted', 100, 'https://images.unsplash.com/photo-1506629082847-11d82b20c87c?auto=format&fit=crop&w=600&q=80', 4.6),
('Windbreaker', 'Clothing', 69.99, 'Jacket', 65, 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?auto=format&fit=crop&w=600&q=80', 4.5),
('Rain Coat', 'Clothing', 99.99, 'Waterproof', 50, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80', 4.6),
('Puffer Jacket', 'Clothing', 129.99, 'Winter', 55, 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?auto=format&fit=crop&w=600&q=80', 4.7),
('Wool Sweater', 'Clothing', 79.99, 'Premium', 60, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80', 4.7),
('Flannel Shirt', 'Clothing', 54.99, 'Plaid', 75, 'https://images.unsplash.com/photo-1596172474987-6baae8d5dd9b?auto=format&fit=crop&w=600&q=80', 4.5),
('Henley Shirt', 'Clothing', 34.99, 'Casual', 90, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80', 4.5),
('Midi Skirt', 'Clothing', 59.99, 'Length', 65, 'https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?auto=format&fit=crop&w=600&q=80', 4.6),
('Maxi Dress', 'Clothing', 79.99, 'Long', 55, 'https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?auto=format&fit=crop&w=600&q=80', 4.6),
('Pencil Skirt', 'Clothing', 49.99, 'Fitted', 70, 'https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?auto=format&fit=crop&w=600&q=80', 4.6),
('Bodysuit', 'Clothing', 39.99, 'Fitted', 85, 'https://images.unsplash.com/photo-1496747611176-4edde16ada9e?auto=format&fit=crop&w=600&q=80', 4.5),
('Trench Coat', 'Clothing', 149.99, 'Classic', 35, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80', 4.7),
('Denim Jacket', 'Clothing', 79.99, 'Casual', 75, 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?auto=format&fit=crop&w=600&q=80', 4.6),
('Sweatpants', 'Clothing', 44.99, 'Comfort', 85, 'https://images.unsplash.com/photo-1506629082847-11d82b20c87c?auto=format&fit=crop&w=600&q=80', 4.5),
('Athletic Shorts', 'Clothing', 34.99, 'Sport', 95, 'https://images.unsplash.com/photo-1506629082847-11d82b20c87c?auto=format&fit=crop&w=600&q=80', 4.5),
('Compression Shirt', 'Clothing', 39.99, 'Performance', 80, 'https://images.unsplash.com/photo-1496747611176-4edde16ada9e?auto=format&fit=crop&w=600&q=80', 4.6),
('Silk Blouse', 'Clothing', 79.99, 'Elegant', 50, 'https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?auto=format&fit=crop&w=600&q=80', 4.7),
('Denim Skirt', 'Clothing', 49.99, 'Classic', 70, 'https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?auto=format&fit=crop&w=600&q=80', 4.5),
('Overalls', 'Clothing', 69.99, 'Retro', 60, 'https://images.unsplash.com/photo-1542272604-787c62d465d1?auto=format&fit=crop&w=600&q=80', 4.5),
('Cami Top', 'Clothing', 24.99, 'Basic', 100, 'https://images.unsplash.com/photo-1496747611176-4edde16ada9e?auto=format&fit=crop&w=600&q=80', 4.4),
('Wrap Dress', 'Clothing', 74.99, 'Flattering', 65, 'https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?auto=format&fit=crop&w=600&q=80', 4.6);

-- Shoes (40 items)
INSERT IGNORE INTO products (name, category, price, description, stock, image_url, rating) VALUES
('Running Shoes', 'Shoes', 129.99, 'Athletic', 70, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.7),
('Basketball Shoes', 'Shoes', 149.99, 'Sport', 60, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.7),
('Casual Sneakers', 'Shoes', 79.99, 'Everyday', 85, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.6),
('Dress Shoes', 'Shoes', 129.99, 'Formal', 50, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.7),
('Combat Boots', 'Shoes', 99.99, 'Style', 65, 'https://images.unsplash.com/photo-1608256381149-e22b1b786d5e?auto=format&fit=crop&w=600&q=80', 4.6),
('Heels', 'Shoes', 89.99, 'Elegant', 55, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.6),
('Flat Shoes', 'Shoes', 59.99, 'Comfort', 80, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.5),
('Loafers', 'Shoes', 79.99, 'Classic', 70, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.6),
('Sandals', 'Shoes', 39.99, 'Summer', 100, 'https://images.unsplash.com/photo-1455537753646-072dae9b0faf?auto=format&fit=crop&w=600&q=80', 4.5),
('Flip Flops', 'Shoes', 24.99, 'Casual', 120, 'https://images.unsplash.com/photo-1455537753646-072dae9b0faf?auto=format&fit=crop&w=600&q=80', 4.4),
('Slippers', 'Shoes', 34.99, 'Home', 90, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.5),
('Winter Boots', 'Shoes', 129.99, 'Warm', 60, 'https://images.unsplash.com/photo-1608256381149-e22b1b786d5e?auto=format&fit=crop&w=600&q=80', 4.7),
('Snow Boots', 'Shoes', 119.99, 'Insulated', 65, 'https://images.unsplash.com/photo-1608256381149-e22b1b786d5e?auto=format&fit=crop&w=600&q=80', 4.6),
('Chelsea Boots', 'Shoes', 109.99, 'Elegant', 55, 'https://images.unsplash.com/photo-1608256381149-e22b1b786d5e?auto=format&fit=crop&w=600&q=80', 4.7),
('Boat Shoes', 'Shoes', 84.99, 'Classic', 75, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.5),
('Tennis Shoes', 'Shoes', 99.99, 'Sport', 60, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.6),
('Hiking Boots', 'Shoes', 139.99, 'Durable', 50, 'https://images.unsplash.com/photo-1608256381149-e22b1b786d5e?auto=format&fit=crop&w=600&q=80', 4.7),
('Soccer Cleats', 'Shoes', 109.99, 'Sport', 45, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.6),
('Golf Shoes', 'Shoes', 119.99, 'Sport', 40, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.6),
('Skateboard Shoes', 'Shoes', 74.99, 'Sport', 65, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.5),
('Slip-Ons', 'Shoes', 59.99, 'Easy', 80, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.5),
('Oxford Shoes', 'Shoes', 99.99, 'Formal', 60, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.6),
('Moccasins', 'Shoes', 64.99, 'Comfort', 75, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.5),
('Pumps', 'Shoes', 79.99, 'Elegant', 65, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.6),
('Wedges', 'Shoes', 84.99, 'Style', 60, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.6),
('Brogues', 'Shoes', 119.99, 'Classic', 50, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.7),
('Espadrilles', 'Shoes', 69.99, 'Casual', 70, 'https://images.unsplash.com/photo-1455537753646-072dae9b0faf?auto=format&fit=crop&w=600&q=80', 4.5),
('Thong Sandals', 'Shoes', 29.99, 'Simple', 110, 'https://images.unsplash.com/photo-1455537753646-072dae9b0faf?auto=format&fit=crop&w=600&q=80', 4.4),
('Strappy Sandals', 'Shoes', 79.99, 'Elegant', 65, 'https://images.unsplash.com/photo-1455537753646-072dae9b0faf?auto=format&fit=crop&w=600&q=80', 4.6),
('Gladiator Sandals', 'Shoes', 89.99, 'Trendy', 60, 'https://images.unsplash.com/photo-1455537753646-072dae9b0faf?auto=format&fit=crop&w=600&q=80', 4.5),
('Cross-Training', 'Shoes', 119.99, 'Sport', 55, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.6),
('Track Shoes', 'Shoes', 109.99, 'Sport', 50, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.6),
('Field Hockey', 'Shoes', 99.99, 'Sport', 40, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.5),
('Lacrosse Shoes', 'Shoes', 104.99, 'Sport', 45, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.5),
('Ballet Pointe', 'Shoes', 89.99, 'Dance', 35, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.7),
('Dance Shoes', 'Shoes', 74.99, 'Dance', 55, 'https://images.unsplash.com/photo-1543163521-9eeaab60908f?auto=format&fit=crop&w=600&q=80', 4.6),
('Cycling Shoes', 'Shoes', 129.99, 'Sport', 45, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.7),
('Water Shoes', 'Shoes', 49.99, 'Beach', 75, 'https://images.unsplash.com/photo-1455537753646-072dae9b0faf?auto=format&fit=crop&w=600&q=80', 4.5),
('Aqua Shoes', 'Shoes', 54.99, 'Beach', 70, 'https://images.unsplash.com/photo-1455537753646-072dae9b0faf?auto=format&fit=crop&w=600&q=80', 4.5),
('Barefoot Shoes', 'Shoes', 89.99, 'Minimal', 50, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.6);

-- Home & Garden (50 items)
INSERT IGNORE INTO products (name, category, price, description, stock, image_url, rating) VALUES
('Cookware Set', 'Home & Garden', 199.99, 'Kitchen', 40, 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?auto=format&fit=crop&w=600&q=80', 4.7),
('Frying Pan', 'Home & Garden', 39.99, 'Cooking', 80, 'https://images.unsplash.com/photo-1585697916319-e2c7b17a22c5?auto=format&fit=crop&w=600&q=80', 4.6),
('Coffee Maker', 'Home & Garden', 49.99, 'Appliance', 70, 'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?auto=format&fit=crop&w=600&q=80', 4.5),
('Blender', 'Home & Garden', 59.99, 'Appliance', 65, 'https://images.unsplash.com/photo-1584568694244-14fbbc50d688?auto=format&fit=crop&w=600&q=80', 4.6),
('Toaster Oven', 'Home & Garden', 79.99, 'Appliance', 55, 'https://images.unsplash.com/photo-1584568694244-14fbbc50d688?auto=format&fit=crop&w=600&q=80', 4.6),
('Microwave', 'Home & Garden', 99.99, 'Appliance', 50, 'https://images.unsplash.com/photo-1584568694244-14fbbc50d688?auto=format&fit=crop&w=600&q=80', 4.5),
('Dishwasher', 'Home & Garden', 399.99, 'Appliance', 20, 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=600&q=80', 4.7),
('Washing Machine', 'Home & Garden', 499.99, 'Appliance', 15, 'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?auto=format&fit=crop&w=600&q=80', 4.8),
('Dryer', 'Home & Garden', 449.99, 'Appliance', 18, 'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?auto=format&fit=crop&w=600&q=80', 4.7),
('Refrigerator', 'Home & Garden', 799.99, 'Appliance', 10, 'https://images.unsplash.com/photo-1584568694244-14fbbc50d688?auto=format&fit=crop&w=600&q=80', 4.8),
('Electric Oven', 'Home & Garden', 599.99, 'Appliance', 12, 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80', 4.7),
('Gas Range', 'Home & Garden', 699.99, 'Appliance', 14, 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80', 4.7),
('Bed Frame', 'Home & Garden', 299.99, 'Furniture', 30, 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80', 4.7),
('Mattress', 'Home & Garden', 599.99, 'Furniture', 25, 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80', 4.8),
('Pillow Set', 'Home & Garden', 79.99, 'Bedding', 60, 'https://images.unsplash.com/photo-1584100936595-c894ceddb10e?auto=format&fit=crop&w=600&q=80', 4.6),
('Bed Sheets', 'Home & Garden', 49.99, 'Bedding', 85, 'https://images.unsplash.com/photo-1584100936595-c894ceddb10e?auto=format&fit=crop&w=600&q=80', 4.6),
('Comforter', 'Home & Garden', 89.99, 'Bedding', 70, 'https://images.unsplash.com/photo-1584100936595-c894ceddb10e?auto=format&fit=crop&w=600&q=80', 4.6),
('Sofa', 'Home & Garden', 799.99, 'Furniture', 20, 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80', 4.7),
('Armchair', 'Home & Garden', 399.99, 'Furniture', 35, 'https://images.unsplash.com/photo-1567538096051-b6643b2afb2f?auto=format&fit=crop&w=600&q=80', 4.6),
('Dining Table', 'Home & Garden', 499.99, 'Furniture', 25, 'https://images.unsplash.com/photo-1551632786-de41ec369055?auto=format&fit=crop&w=600&q=80', 4.7),
('Dining Chairs', 'Home & Garden', 199.99, 'Furniture', 40, 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80', 4.6),
('Coffee Table', 'Home & Garden', 149.99, 'Furniture', 50, 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80', 4.6),
('TV Stand', 'Home & Garden', 129.99, 'Furniture', 55, 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80', 4.5),
('Bookshelf', 'Home & Garden', 99.99, 'Furniture', 60, 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80', 4.5),
('Desk', 'Home & Garden', 199.99, 'Furniture', 45, 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80', 4.6),
('Office Chair', 'Home & Garden', 199.99, 'Furniture', 50, 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80', 4.7),
('Nightstand', 'Home & Garden', 79.99, 'Furniture', 70, 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80', 4.5),
('Dresser', 'Home & Garden', 299.99, 'Furniture', 35, 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80', 4.6),
('Lamp', 'Home & Garden', 49.99, 'Lighting', 80, 'https://images.unsplash.com/photo-1565636192335-14c1b81e2d5e?auto=format&fit=crop&w=600&q=80', 4.5),
('Ceiling Light', 'Home & Garden', 79.99, 'Lighting', 65, 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=80', 4.5),
('Curtains', 'Home & Garden', 59.99, 'Decor', 75, 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80', 4.5),
('Rug', 'Home & Garden', 149.99, 'Decor', 40, 'https://images.unsplash.com/photo-1567538096051-b6643b2afb2f?auto=format&fit=crop&w=600&q=80', 4.6),
('Plant Pot', 'Home & Garden', 34.99, 'Garden', 100, 'https://images.unsplash.com/photo-1511925539165-c61ae3da1771?auto=format&fit=crop&w=600&q=80', 4.4),
('Plants', 'Home & Garden', 79.99, 'Garden', 55, 'https://images.unsplash.com/photo-1462819552909-5fb87a34e1b3?auto=format&fit=crop&w=600&q=80', 4.6),
('Garden Hose', 'Home & Garden', 34.99, 'Garden', 85, 'https://images.unsplash.com/photo-1574263867373-f651fcf17761?auto=format&fit=crop&w=600&q=80', 4.5),
('Lawnmower', 'Home & Garden', 299.99, 'Garden', 25, 'https://images.unsplash.com/photo-1574263867373-f651fcf17761?auto=format&fit=crop&w=600&q=80', 4.7),
('Garden Shears', 'Home & Garden', 34.99, 'Garden', 90, 'https://images.unsplash.com/photo-1574263867373-f651fcf17761?auto=format&fit=crop&w=600&q=80', 4.5),
('Garden Spade', 'Home & Garden', 39.99, 'Garden', 80, 'https://images.unsplash.com/photo-1574263867373-f651fcf17761?auto=format&fit=crop&w=600&q=80', 4.5),
('Rake', 'Home & Garden', 34.99, 'Garden', 85, 'https://images.unsplash.com/photo-1574263867373-f651fcf17761?auto=format&fit=crop&w=600&q=80', 4.4),
('Shovel', 'Home & Garden', 44.99, 'Garden', 75, 'https://images.unsplash.com/photo-1574263867373-f651fcf17761?auto=format&fit=crop&w=600&q=80', 4.5),
('Wheelbarrow', 'Home & Garden', 79.99, 'Garden', 50, 'https://images.unsplash.com/photo-1574263867373-f651fcf17761?auto=format&fit=crop&w=600&q=80', 4.6),
('Garden Gloves', 'Home & Garden', 19.99, 'Garden', 120, 'https://images.unsplash.com/photo-1574263867373-f651fcf17761?auto=format&fit=crop&w=600&q=80', 4.4),
('Tool Set', 'Home & Garden', 79.99, 'Tools', 65, 'https://images.unsplash.com/photo-1609387076193-e0b05caef0bb?auto=format&fit=crop&w=600&q=80', 4.6),
('Power Drill', 'Home & Garden', 99.99, 'Tools', 55, 'https://images.unsplash.com/photo-1527694712202-7fae4d309713?auto=format&fit=crop&w=600&q=80', 4.7),
('Ladder', 'Home & Garden', 89.99, 'Tools', 60, 'https://images.unsplash.com/photo-1563303161-eb2c2ff4ba27?auto=format&fit=crop&w=600&q=80', 4.6),
('Vacuum', 'Home & Garden', 199.99, 'Cleaning', 45, 'https://images.unsplash.com/photo-1584568694244-14fbbc50d688?auto=format&fit=crop&w=600&q=80', 4.7),
('Mop', 'Home & Garden', 34.99, 'Cleaning', 85, 'https://images.unsplash.com/photo-1584568694244-14fbbc50d688?auto=format&fit=crop&w=600&q=80', 4.5),
('Trash Can', 'Home & Garden', 49.99, 'Storage', 70, 'https://images.unsplash.com/photo-1595738221513-11d4a02ce0ca?auto=format&fit=crop&w=600&q=80', 4.5),
('Storage Bins', 'Home & Garden', 39.99, 'Storage', 80, 'https://images.unsplash.com/photo-1595738221513-11d4a02ce0ca?auto=format&fit=crop&w=600&q=80', 4.5);

-- Accessories (24 items)
INSERT IGNORE INTO products (name, category, price, description, stock, image_url, rating) VALUES
('Leather Wallet', 'Accessories', 39.99, 'Slim bifold wallet', 90, 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80', 4.7),
('Classic Belt', 'Accessories', 29.99, 'Everyday leather belt', 120, 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=600&q=80', 4.6),
('Canvas Tote Bag', 'Accessories', 24.99, 'Reusable tote for daily carry', 110, 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=600&q=80', 4.5),
('Crossbody Bag', 'Accessories', 59.99, 'Compact travel bag', 75, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80', 4.7),
('Minimal Watch', 'Accessories', 129.99, 'Clean everyday watch', 60, 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80', 4.8),
('Aviator Sunglasses', 'Accessories', 79.99, 'UV protective shades', 85, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80', 4.6),
('Silk Scarf', 'Accessories', 34.99, 'Soft patterned scarf', 95, 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80', 4.5),
('Stud Earrings', 'Accessories', 19.99, 'Classic jewelry set', 140, 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=600&q=80', 4.6),
('Hoop Earrings', 'Accessories', 24.99, 'Lightweight hoops', 130, 'https://images.unsplash.com/photo-1618151313441-bc79b11e0c1b?auto=format&fit=crop&w=600&q=80', 4.5),
('Pendant Necklace', 'Accessories', 44.99, 'Elegant layered necklace', 100, 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=600&q=80', 4.7),
('Baseball Cap', 'Accessories', 22.99, 'Casual everyday cap', 150, 'https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=600&q=80', 4.5),
('Beanie', 'Accessories', 19.99, 'Warm knit beanie', 140, 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80', 4.4),
('Smart Ring', 'Accessories', 199.99, 'Connected health ring', 35, 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80', 4.8),
('Lanyard Card Holder', 'Accessories', 14.99, 'Office badge holder', 160, 'https://images.unsplash.com/photo-1524148245119-28f1b0c2b9f0?auto=format&fit=crop&w=600&q=80', 4.4),
('Laptop Sleeve', 'Accessories', 34.99, 'Padded device sleeve', 90, 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=600&q=80', 4.6),
('Travel Backpack', 'Accessories', 89.99, 'Carry-on friendly backpack', 70, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', 4.7),
('Passport Holder', 'Accessories', 17.99, 'Travel document sleeve', 120, 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80', 4.5),
('Phone Case', 'Accessories', 18.99, 'Protective smartphone case', 180, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=600&q=80', 4.5),
('Key Organizer', 'Accessories', 24.99, 'Compact key holder', 95, 'https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=600&q=80', 4.6),
('Hair Claw Clip', 'Accessories', 12.99, 'Everyday hair accessory', 150, 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80', 4.4),
('Bracelet Set', 'Accessories', 29.99, 'Stackable bracelet set', 100, 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=600&q=80', 4.6),
('Wallet Chain', 'Accessories', 19.99, 'Streetwear wallet chain', 80, 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80', 4.5),
('Laptop Stand', 'Accessories', 49.99, 'Portable ergonomic stand', 60, 'https://images.unsplash.com/photo-1516321310764-8d6fdc0e6c6d?auto=format&fit=crop&w=600&q=80', 4.7),
('Desk Organizer', 'Accessories', 26.99, 'Minimal desk tray set', 110, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80', 4.6);

-- Sports (50 items)
INSERT IGNORE INTO products (name, category, price, description, stock, image_url, rating) VALUES
('Yoga Mat', 'Sports', 34.99, 'Exercise', 90, 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80', 4.6),
('Dumbbells', 'Sports', 99.99, 'Weights', 60, 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80', 4.7),
('Kettlebell', 'Sports', 39.99, 'Weights', 80, 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80', 4.6),
('Resistance Bands', 'Sports', 29.99, 'Exercise', 100, 'https://images.unsplash.com/photo-1583454110529-18ae0346b612?auto=format&fit=crop&w=600&q=80', 4.5),
('Exercise Bike', 'Sports', 299.99, 'Equipment', 25, 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=600&q=80', 4.7),
('Treadmill', 'Sports', 399.99, 'Equipment', 20, 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=600&q=80', 4.8),
('Elliptical', 'Sports', 349.99, 'Equipment', 22, 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=600&q=80', 4.7),
('Weight Bench', 'Sports', 149.99, 'Equipment', 35, 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80', 4.6),
('Pull-Up Bar', 'Sports', 49.99, 'Equipment', 75, 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80', 4.5),
('Foam Roller', 'Sports', 39.99, 'Recovery', 85, 'https://images.unsplash.com/photo-1533708327737-38049700d5da?auto=format&fit=crop&w=600&q=80', 4.6),
('Jump Rope', 'Sports', 19.99, 'Equipment', 120, 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?auto=format&fit=crop&w=600&q=80', 4.4),
('Basketball', 'Sports', 29.99, 'Ball', 85, 'https://images.unsplash.com/photo-1546519638-68711109d298?auto=format&fit=crop&w=600&q=80', 4.5),
('Soccer Ball', 'Sports', 34.99, 'Ball', 90, 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80', 4.5),
('Tennis Racket', 'Sports', 89.99, 'Racket', 55, 'https://images.unsplash.com/photo-1554224311-beee415c201?auto=format&fit=crop&w=600&q=80', 4.6),
('Tennis Balls', 'Sports', 19.99, 'Ball', 110, 'https://images.unsplash.com/photo-1554224311-beee415c201?auto=format&fit=crop&w=600&q=80', 4.4),
('Badminton Set', 'Sports', 39.99, 'Set', 70, 'https://images.unsplash.com/photo-1554224311-beee415c201?auto=format&fit=crop&w=600&q=80', 4.5),
('Ping Pong Set', 'Sports', 44.99, 'Set', 65, 'https://images.unsplash.com/photo-1568049786900-cd41a0ed3fbe?auto=format&fit=crop&w=600&q=80', 4.5),
('Baseball Glove', 'Sports', 59.99, 'Equipment', 60, 'https://images.unsplash.com/photo-1568049786900-cd41a0ed3fbe?auto=format&fit=crop&w=600&q=80', 4.6),
('Baseball Bat', 'Sports', 69.99, 'Equipment', 55, 'https://images.unsplash.com/photo-1568049786900-cd41a0ed3fbe?auto=format&fit=crop&w=600&q=80', 4.5),
('Cricket Set', 'Sports', 79.99, 'Set', 50, 'https://images.unsplash.com/photo-1568049786900-cd41a0ed3fbe?auto=format&fit=crop&w=600&q=80', 4.6),
('Skateboard', 'Sports', 79.99, 'Board', 65, 'https://images.unsplash.com/photo-1516821612202-f1f5106fb3ef?auto=format&fit=crop&w=600&q=80', 4.6),
('Surfboard', 'Sports', 199.99, 'Board', 35, 'https://images.unsplash.com/photo-1509966756855-a6002541da7d?auto=format&fit=crop&w=600&q=80', 4.7),
('Snowboard', 'Sports', 249.99, 'Board', 30, 'https://images.unsplash.com/photo-1551958219-acbc608c6c3b?auto=format&fit=crop&w=600&q=80', 4.7),
('Skis', 'Sports', 299.99, 'Equipment', 25, 'https://images.unsplash.com/photo-1551958219-acbc608c6c3b?auto=format&fit=crop&w=600&q=80', 4.7),
('Bicycle', 'Sports', 399.99, 'Bike', 30, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80', 4.7),
('Scooter', 'Sports', 99.99, 'Ride', 50, 'https://images.unsplash.com/photo-1516821612202-f1f5106fb3ef?auto=format&fit=crop&w=600&q=80', 4.6),
('Roller Skates', 'Sports', 89.99, 'Skates', 55, 'https://images.unsplash.com/photo-1516821612202-f1f5106fb3ef?auto=format&fit=crop&w=600&q=80', 4.5),
('Ice Skates', 'Sports', 99.99, 'Skates', 45, 'https://images.unsplash.com/photo-1551958219-acbc608c6c3b?auto=format&fit=crop&w=600&q=80', 4.6),
('Camping Tent', 'Sports', 149.99, 'Camping', 40, 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=600&q=80', 4.7),
('Sleeping Bag', 'Sports', 79.99, 'Camping', 60, 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=600&q=80', 4.6),
('Backpack', 'Sports', 89.99, 'Hiking', 65, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80', 4.6),
('Camping Stove', 'Sports', 49.99, 'Camping', 75, 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=600&q=80', 4.5),
('Flashlight', 'Sports', 34.99, 'Camping', 90, 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=600&q=80', 4.5),
('Compass', 'Sports', 24.99, 'Navigation', 100, 'https://images.unsplash.com/photo-1511314314988-a01efa1d4f06?auto=format&fit=crop&w=600&q=80', 4.4),
('Water Bottle', 'Sports', 34.99, 'Hydration', 95, 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=600&q=80', 4.6),
('Cooler', 'Sports', 79.99, 'Storage', 60, 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=600&q=80', 4.6),
('Fishing Rod', 'Sports', 89.99, 'Fishing', 55, 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80', 4.5),
('Tackle Box', 'Sports', 49.99, 'Fishing', 70, 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?auto=format&fit=crop&w=600&q=80', 4.5),
('Swimming Goggles', 'Sports', 29.99, 'Swimming', 100, 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?auto=format&fit=crop&w=600&q=80', 4.5),
('Snorkel Set', 'Sports', 59.99, 'Water', 70, 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?auto=format&fit=crop&w=600&q=80', 4.5),
('Scuba Set', 'Sports', 499.99, 'Diving', 15, 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?auto=format&fit=crop&w=600&q=80', 4.8),
('Golf Putter', 'Sports', 79.99, 'Golf', 55, 'https://images.unsplash.com/photo-1535728915884-6200eddc9abf?auto=format&fit=crop&w=600&q=80', 4.5),
('Golf Driver', 'Sports', 149.99, 'Golf', 40, 'https://images.unsplash.com/photo-1535728915884-6200eddc9abf?auto=format&fit=crop&w=600&q=80', 4.6),
('Golf Balls', 'Sports', 39.99, 'Golf', 80, 'https://images.unsplash.com/photo-1535728915884-6200eddc9abf?auto=format&fit=crop&w=600&q=80', 4.4),
('Golf Bag', 'Sports', 99.99, 'Golf', 50, 'https://images.unsplash.com/photo-1535728915884-6200eddc9abf?auto=format&fit=crop&w=600&q=80', 4.5),
('Boxing Gloves', 'Sports', 59.99, 'Boxing', 65, 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?auto=format&fit=crop&w=600&q=80', 4.6),
('Speed Bag', 'Sports', 89.99, 'Boxing', 45, 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?auto=format&fit=crop&w=600&q=80', 4.5),
('Heavy Bag', 'Sports', 149.99, 'Boxing', 35, 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?auto=format&fit=crop&w=600&q=80', 4.6),
('Punching Bag', 'Sports', 79.99, 'Boxing', 50, 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?auto=format&fit=crop&w=600&q=80', 4.5),
('Wrestling Mat', 'Sports', 199.99, 'Wrestling', 20, 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?auto=format&fit=crop&w=600&q=80', 4.7);

-- Test Users for Authentication (Password: password hashed with bcrypt)
-- Note: Passwords should be hashed in production. These are test accounts only.
DELETE FROM users WHERE email IN ('test@example.com', 'admin@example.com', 'demo@example.com');
INSERT INTO users (email, password, name, role) VALUES
('test@example.com', '$2a$10$YQvEOYVbTLlS0MKfFxW0QOS.O2sVeLjj09.9Xb5FE2S8w1MUvvbdC', 'Test User', 'ROLE_USER'),
('admin@example.com', '$2a$10$YQvEOYVbTLlS0MKfFxW0QOS.O2sVeLjj09.9Xb5FE2S8w1MUvvbdC', 'Admin User', 'ROLE_ADMIN'),
('demo@example.com', '$2a$10$YQvEOYVbTLlS0MKfFxW0QOS.O2sVeLjj09.9Xb5FE2S8w1MUvvbdC', 'Demo User', 'ROLE_USER');

-- Product schema/data consistency hardening
-- Column `gender` is managed by JPA/Hibernate and should not be added here

UPDATE products
SET image_url = 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80'
WHERE image_url IS NULL OR TRIM(image_url) = '';

UPDATE products
SET rating = 4.5
WHERE rating IS NULL;

-- Start with safe default
UPDATE products SET gender = 'unisex';

-- Product-name based gender assignment for fashion items
UPDATE products
SET gender = 'female'
WHERE LOWER(name) REGEXP 'dress|skirt|blouse|heels|earrings|necklace|cami|bodysuit|pencil skirt|midi|maxi';

UPDATE products
SET gender = 'male'
WHERE LOWER(name) REGEXP 'blazer|polo|chinos|oxford|dress pants|cargo pants|henley';

-- Category-level normalization for neutral categories
UPDATE products
SET gender = 'unisex'
WHERE LOWER(category) REGEXP 'electronic|home|garden|sports|accessories';

-- Enforce required product fields
DELETE FROM products
WHERE id IS NULL
	OR name IS NULL OR TRIM(name) = ''
	OR category IS NULL OR TRIM(category) = ''
	OR price IS NULL
	OR image_url IS NULL OR TRIM(image_url) = ''
	OR rating IS NULL;

-- Keep a clean, distributed 100-product catalog
-- (seed selection using temporary tables removed because some MySQL versions
-- do not allow selecting from the same table during insert/delete operations,
-- which caused startup failures in environments with older MySQL engines.)
-- If you need to enforce a limited catalog, run a separate migration or
-- precompute `selected_products` outside of the data.sql init script.