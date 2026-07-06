import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from store.models import Category, Product
from django.contrib.auth import get_user_model

User = get_user_model()

# Create superuser
if not User.objects.filter(email='admin@shop.com').exists():
    User.objects.create_superuser(username='admin', email='admin@shop.com', password='admin123')
    print('Superuser created: admin@shop.com / admin123')

# Create test user
if not User.objects.filter(email='user@shop.com').exists():
    User.objects.create_user(username='testuser', email='user@shop.com', password='user1234')
    print('Test user created: user@shop.com / user1234')

# Categories
categories_data = [
    {'name': 'Electronics', 'slug': 'electronics', 'description': 'Gadgets, phones, laptops and more'},
    {'name': 'Clothing', 'slug': 'clothing', 'description': 'Fashion for men and women'},
    {'name': 'Home & Garden', 'slug': 'home-garden', 'description': 'Everything for your home'},
    {'name': 'Sports', 'slug': 'sports', 'description': 'Sports and fitness equipment'},
    {'name': 'Books', 'slug': 'books', 'description': 'Books, e-books and more'},
]

for c in categories_data:
    Category.objects.get_or_create(slug=c['slug'], defaults=c)

print('Categories created.')

# Products
electronics = Category.objects.get(slug='electronics')
clothing = Category.objects.get(slug='clothing')
home = Category.objects.get(slug='home-garden')
sports = Category.objects.get(slug='sports')
books = Category.objects.get(slug='books')

products_data = [
    # Electronics
    {'category': electronics, 'name': 'iPhone 15 Pro', 'slug': 'iphone-15-pro', 'description': 'Latest Apple iPhone with A17 Pro chip, titanium design, and advanced camera system.', 'price': 999.99, 'original_price': 1199.99, 'stock': 50, 'rating': 4.8, 'reviews_count': 324, 'is_featured': True},
    {'category': electronics, 'name': 'MacBook Air M3', 'slug': 'macbook-air-m3', 'description': 'Ultra-thin laptop with Apple M3 chip, 18-hour battery life.', 'price': 1099.00, 'original_price': 1299.00, 'stock': 30, 'rating': 4.9, 'reviews_count': 201, 'is_featured': True},
    {'category': electronics, 'name': 'Samsung 4K OLED TV 55"', 'slug': 'samsung-4k-oled-tv-55', 'description': 'Stunning 4K OLED display with HDR10+ and smart TV features.', 'price': 799.00, 'original_price': 1100.00, 'stock': 15, 'rating': 4.7, 'reviews_count': 98, 'is_featured': False},
    {'category': electronics, 'name': 'Sony WH-1000XM5', 'slug': 'sony-wh1000xm5', 'description': 'Industry-leading noise cancelling headphones with 30-hour battery.', 'price': 279.99, 'original_price': 349.99, 'stock': 80, 'rating': 4.8, 'reviews_count': 512, 'is_featured': True},
    {'category': electronics, 'name': 'iPad Pro 12.9"', 'slug': 'ipad-pro-129', 'description': 'M2 chip, Liquid Retina XDR display, works with Apple Pencil.', 'price': 1099.00, 'original_price': None, 'stock': 40, 'rating': 4.7, 'reviews_count': 176, 'is_featured': False},
    # Clothing
    {'category': clothing, 'name': 'Classic White T-Shirt', 'slug': 'classic-white-tshirt', 'description': 'Premium 100% cotton, relaxed fit, perfect for everyday wear.', 'price': 29.99, 'original_price': 39.99, 'stock': 200, 'rating': 4.5, 'reviews_count': 88, 'is_featured': False},
    {'category': clothing, 'name': 'Slim Fit Jeans', 'slug': 'slim-fit-jeans', 'description': 'Modern slim fit jeans in classic dark blue. Stretch denim fabric.', 'price': 59.99, 'original_price': 89.99, 'stock': 150, 'rating': 4.4, 'reviews_count': 64, 'is_featured': True},
    {'category': clothing, 'name': 'Leather Jacket', 'slug': 'leather-jacket', 'description': 'Genuine leather biker jacket with inner fleece lining.', 'price': 189.99, 'original_price': 249.99, 'stock': 45, 'rating': 4.7, 'reviews_count': 43, 'is_featured': True},
    # Home
    {'category': home, 'name': 'Nespresso Vertuo Pop', 'slug': 'nespresso-vertuo-pop', 'description': 'Compact coffee machine with 5 cup sizes and rapid heat-up.', 'price': 89.99, 'original_price': 119.99, 'stock': 60, 'rating': 4.6, 'reviews_count': 231, 'is_featured': True},
    {'category': home, 'name': 'Dyson V15 Vacuum', 'slug': 'dyson-v15-vacuum', 'description': 'Intelligent cordless vacuum with laser dust detection.', 'price': 599.99, 'original_price': 699.99, 'stock': 25, 'rating': 4.8, 'reviews_count': 312, 'is_featured': True},
    # Sports
    {'category': sports, 'name': 'Nike Air Max 270', 'slug': 'nike-air-max-270', 'description': 'Iconic running shoes with Max Air unit for all-day comfort.', 'price': 129.99, 'original_price': 159.99, 'stock': 90, 'rating': 4.6, 'reviews_count': 427, 'is_featured': True},
    {'category': sports, 'name': 'Yoga Mat Pro', 'slug': 'yoga-mat-pro', 'description': 'Non-slip, eco-friendly 6mm thick yoga mat with carry strap.', 'price': 34.99, 'original_price': 49.99, 'stock': 120, 'rating': 4.5, 'reviews_count': 183, 'is_featured': False},
    # Books
    {'category': books, 'name': 'Clean Code', 'slug': 'clean-code', 'description': 'A Handbook of Agile Software Craftsmanship by Robert C. Martin.', 'price': 34.99, 'original_price': None, 'stock': 75, 'rating': 4.9, 'reviews_count': 1024, 'is_featured': False},
    {'category': books, 'name': 'The Pragmatic Programmer', 'slug': 'pragmatic-programmer', 'description': 'Your journey to mastery, 20th Anniversary Edition.', 'price': 39.99, 'original_price': None, 'stock': 60, 'rating': 4.8, 'reviews_count': 876, 'is_featured': False},
]

for p in products_data:
    Product.objects.get_or_create(slug=p['slug'], defaults=p)

print(f'Created {len(products_data)} products.')
print('\nDone! Backend is ready.')
