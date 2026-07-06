from rest_framework import serializers
from .models import Category, Product, Order, OrderItem, Review


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ('id', 'name', 'slug', 'description', 'image')


class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    discount_percent = serializers.ReadOnlyField()

    class Meta:
        model = Product
        fields = (
            'id', 'category', 'category_name', 'name', 'slug',
            'description', 'price', 'original_price', 'image',
            'stock', 'rating', 'reviews_count', 'is_featured',
            'discount_percent', 'created_at',
        )


class ReviewSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Review
        fields = ('id', 'user', 'user_name', 'rating', 'comment', 'created_at')
        read_only_fields = ('user',)


class OrderItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source='product.name', read_only=True)
    product_image = serializers.ImageField(source='product.image', read_only=True)
    subtotal = serializers.ReadOnlyField()

    class Meta:
        model = OrderItem
        fields = ('id', 'product', 'product_name', 'product_image', 'quantity', 'price', 'subtotal')


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = ('id', 'status', 'total_price', 'shipping_address', 'items', 'created_at', 'updated_at')
        read_only_fields = ('user',)


class CreateOrderSerializer(serializers.Serializer):
    shipping_address = serializers.CharField()
    items = serializers.ListField(child=serializers.DictField())

    def create(self, validated_data):
        user = self.context['request'].user
        items_data = validated_data['items']
        total = 0
        order = Order.objects.create(
            user=user,
            shipping_address=validated_data['shipping_address'],
            total_price=0,
        )
        for item in items_data:
            product = Product.objects.get(id=item['product_id'])
            qty = int(item['quantity'])
            price = product.price
            OrderItem.objects.create(order=order, product=product, quantity=qty, price=price)
            total += price * qty
        order.total_price = total
        order.save()
        return order
