from django.urls import include, path
from rest_framework.routers import SimpleRouter
from rest_framework_simplejwt.views import TokenRefreshView

from .views import CadastroView, FavoritoViewSet, FilmeViewSet, LoginView

router = SimpleRouter()
router.register('filmes', FilmeViewSet, basename='filme')
router.register('favoritos', FavoritoViewSet, basename='favorito')

urlpatterns = [
    path('cadastro/', CadastroView.as_view(), name='cadastro'),
    path('login/', LoginView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token-refresh'),
    path('', include(router.urls)),
]
