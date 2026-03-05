from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CategoryView, PlaceView, BlogView

router = DefaultRouter()
router.register('categories', CategoryView)
router.register('places', PlaceView)
router.register('blogs', BlogView)

urlpatterns = [
    path('', include(router.urls)),
]
