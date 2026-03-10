from django.shortcuts import get_object_or_404
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Product, Category, CartItem, Order
import json

# ---------------- USER AUTH ----------------

@csrf_exempt
def signup_view(request):
    if request.method == "POST":
        data = json.loads(request.body)
        if User.objects.filter(username=data["username"]).exists():
            return JsonResponse({"error": "Username already exists"}, status=400)
        user = User.objects.create_user(username=data["username"], password=data["password"])
        return JsonResponse({"status": "ok"})
    return JsonResponse({"error": "invalid method"}, status=400)


@csrf_exempt
def login_view(request):
    if request.method == "POST":
        data = json.loads(request.body)
        username = data.get("username")
        password = data.get("password")
        user = authenticate(username=username, password=password)
        if user:
            login(request, user)
            return JsonResponse({"status": "ok", "username": username})
        else:
            return JsonResponse({"error": "Invalid credentials"}, status=401)
    return JsonResponse({"error": "invalid method"}, status=400)


@csrf_exempt
def logout_view(request):
    if request.method == "POST":
        logout(request)
        return JsonResponse({"status": "ok"})
    return JsonResponse({"error": "invalid method"}, status=400)


# ---------------- PRODUCT CRUD ----------------

@csrf_exempt
def product_list(request):
    if request.method == "GET":
        category_name = request.GET.get("category")
        
        if category_name and category_name.lower() != "all":
            products = Product.objects.filter(category__name__iexact=category_name)
        else:
            products = Product.objects.all()
        
        product_data = [
            {
                "id": p.id,
                "name": p.name,
                "price": float(p.price),
                "stock": p.stock,
                "category": p.category.name if p.category else None,
                "image": p.image.url if p.image else None,
            }
            for p in products
        ]
        return JsonResponse(product_data, safe=False)
    
    elif request.method == "POST":
        data = json.loads(request.body)
        cat, _ = Category.objects.get_or_create(name=data["category"])
        product = Product.objects.create(
            name=data["name"],
            category=cat,
            price=data["price"],
            stock=data["stock"]
        )
        return JsonResponse({"id": product.id})
    
    return JsonResponse({"error": "invalid method"}, status=400)


@csrf_exempt
def cart_add(request):
    if request.method == "POST":
        if not request.user.is_authenticated:
            return JsonResponse({"error": "Login required"}, status=401)

        data = json.loads(request.body)
        product = get_object_or_404(Product, id=data["product_id"])
        quantity = int(data.get("quantity", 1))

        # Check stock
        if quantity > product.stock:
            return JsonResponse({"error": f"Only {product.stock} items in stock"}, status=400)

        cart_item, created = CartItem.objects.get_or_create(user=request.user, product=product)
        cart_item.quantity = quantity
        cart_item.save()

        return JsonResponse({"status": "added", "quantity": cart_item.quantity})
    return JsonResponse({"error": "invalid method"}, status=400)


def cart_view(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Login required"}, status=401)
    items = CartItem.objects.filter(user=request.user)
    cart_data = [
        {
            "id": i.id,
            "name": i.product.name,
            "quantity": i.quantity,
            "price": float(i.product.price) * i.quantity
        } for i in items
    ]
    return JsonResponse(cart_data, safe=False)


@csrf_exempt
def cart_update(request):
    if request.method == "POST":
        if not request.user.is_authenticated:
            return JsonResponse({"error": "Login required"}, status=401)
        data = json.loads(request.body)
        try:
            cart_item = CartItem.objects.get(id=data["cart_item_id"], user=request.user)
        except CartItem.DoesNotExist:
            return JsonResponse({"error": "Item not found"}, status=404)

        # Check stock before updating
        if data.get("quantity", cart_item.quantity) > cart_item.product.stock:
            return JsonResponse({"error": f"Only {cart_item.product.stock} items in stock"}, status=400)

        cart_item.quantity = data.get("quantity", cart_item.quantity)
        cart_item.save()
        return JsonResponse({"status": "updated"})
    return JsonResponse({"error": "invalid method"}, status=400)


@csrf_exempt
def cart_delete(request):
    if request.method == "POST":
        if not request.user.is_authenticated:
            return JsonResponse({"error": "Login required"}, status=401)
        data = json.loads(request.body)
        try:
            cart_item = CartItem.objects.get(id=data["cart_item_id"], user=request.user)
            cart_item.delete()
        except CartItem.DoesNotExist:
            return JsonResponse({"error": "Item not found"}, status=404)
        return JsonResponse({"status": "deleted"})
    return JsonResponse({"error": "invalid method"}, status=400)



from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import CartItem, Order

@csrf_exempt
def checkout(request):
    if request.method == "POST":
        if not request.user.is_authenticated:
            return JsonResponse({"error": "Login required"}, status=401)

        items = CartItem.objects.filter(user=request.user)
        if not items.exists():
            return JsonResponse({"error": "Cart is empty"}, status=400)

        total = 0
        for item in items:
            if item.quantity > item.product.stock:
                return JsonResponse({"error": f"Not enough stock for {item.product.name}"}, status=400)
            
            #  Reduce stock
            item.product.stock -= item.quantity
            item.product.save()  
            total += item.product.price * item.quantity

        # create order
        order = Order.objects.create(user=request.user, total=total)
        order.items.set(items)
        items.delete()  # clear cart

        return JsonResponse({"status": "order placed", "total": total})
    return JsonResponse({"error": "invalid method"}, status=400)




@csrf_exempt
def product_update(request, pk):
    """Edit product details (admin only)"""
    if request.method == "POST":
        if not request.user.is_staff:
            return JsonResponse({"error": "Admin access required"}, status=403)

        data = json.loads(request.body)
        product = get_object_or_404(Product, pk=pk)

        product.name = data.get("name", product.name)
        product.price = data.get("price", product.price)
        product.stock = data.get("stock", product.stock)

        if "category" in data:
            cat, _ = Category.objects.get_or_create(name=data["category"])
            product.category = cat

        product.save()
        return JsonResponse({
            "status": "updated",
            "product": {
                "id": product.id,
                "name": product.name,
                "price": float(product.price),
                "stock": product.stock
            }
        })
    return JsonResponse({"error": "invalid method"}, status=400)


@csrf_exempt
def product_delete(request, pk):
    """Delete product (admin only)"""
    if request.method == "POST":
        if not request.user.is_staff:
            return JsonResponse({"error": "Admin access required"}, status=403)
        product = get_object_or_404(Product, pk=pk)
        product.delete()
        return JsonResponse({"status": "deleted"})
    return JsonResponse({"error": "invalid method"}, status=400)


@csrf_exempt
def restock_product(request, pk):
    """Restock product (admin only)"""
    if request.method == "POST":
        if not request.user.is_staff:
            return JsonResponse({"error": "Admin access required"}, status=403)

        data = json.loads(request.body)
        restock_qty = int(data.get("quantity", 0))
        if restock_qty <= 0:
            return JsonResponse({"error": "Invalid quantity"}, status=400)

        product = get_object_or_404(Product, pk=pk)
        product.stock += restock_qty
        product.save()

        return JsonResponse({"status": "restocked", "new_stock": product.stock})
    return JsonResponse({"error": "invalid method"}, status=400)




def category_list(request):
    if request.method == "GET":
        categories = list(Category.objects.values("id", "name"))
        return JsonResponse(categories, safe=False)
    


