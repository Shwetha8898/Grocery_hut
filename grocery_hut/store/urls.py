from django.urls import path
from . import views 

urlpatterns = [
    path('signup/', views.signup_view),
    path('login/', views.login_view),
    path('products/', views.product_list),
    path('cart/', views.cart_view),
    path('cart/add/', views.cart_add),
    path('cart/update/', views.cart_update),
    path('cart/delete/', views.cart_delete),
    path('checkout/', views.checkout),
    path("products/<int:pk>/update/", views.product_update),
    path("products/<int:pk>/delete/", views.product_delete),
    path("products/<int:pk>/restock/", views.restock_product),
    path("categories/", views.category_list, name="category_list"),
    


    

]
