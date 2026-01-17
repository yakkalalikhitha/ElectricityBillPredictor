from django.urls import path
from rest_framework.authtoken.views import obtain_auth_token 
from .views import predict_bill, add_device
from .views import logout_view


urlpatterns = [
    path('predict/', predict_bill),
    path('add_device/', add_device),
    path('login/', obtain_auth_token),
    path('logout/', logout_view),
]






