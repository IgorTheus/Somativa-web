from django.contrib.auth import get_user_model
from django.db import IntegrityError
from django.db.models import Q
from rest_framework import mixins, permissions, status, viewsets
from rest_framework.exceptions import ValidationError
from rest_framework.generics import CreateAPIView
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken

from .models import Favorito, Filme
from .serializers import (
    CadastroSerializer,
    FavoritoSerializer,
    FilmeSerializer,
    LoginSerializer,
    UsuarioSerializer,
)

User = get_user_model()


class CadastroView(CreateAPIView):
    """POST /api/cadastro/ — cria um usuário. Aberta a qualquer pessoa."""

    serializer_class = CadastroSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []  # um token vencido no navegador não pode atrapalhar o cadastro

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        usuario = serializer.save()
        return Response(UsuarioSerializer(usuario).data, status=status.HTTP_201_CREATED)


class LoginView(APIView):
    """POST /api/login/ — autentica por usuário OU e-mail e devolve os tokens JWT."""

    permission_classes = [permissions.AllowAny]
    authentication_classes = []

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        identificador = serializer.validated_data['identifier'].strip()

        usuario = User.objects.filter(
            Q(username__iexact=identificador) | Q(email__iexact=identificador)
        ).first()

        if not usuario or not usuario.is_active or not usuario.check_password(
            serializer.validated_data['password']
        ):
            return Response(
                {'detail': 'Usuário, e-mail ou senha incorretos.'},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        refresh = RefreshToken.for_user(usuario)
        return Response(
            {
                'access': str(refresh.access_token),
                'refresh': str(refresh),
                'usuario': UsuarioSerializer(usuario).data,
            }
        )


class FilmeViewSet(viewsets.ReadOnlyModelViewSet):
    """
    GET /api/filmes/        — lista o catálogo
    GET /api/filmes/{id}/   — detalhe de um filme
    Os filmes são cadastrados pelo Django Admin (não há escrita pela API).
    """

    queryset = Filme.objects.all()
    serializer_class = FilmeSerializer
    permission_classes = [permissions.AllowAny]


class FavoritoViewSet(
    mixins.ListModelMixin,
    mixins.CreateModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    """
    GET    /api/favoritos/        — favoritos do usuário logado
    POST   /api/favoritos/        — {"filme": id} adiciona aos favoritos
    DELETE /api/favoritos/{id}/   — remove (id = id do favorito)

    Exige login. O usuário vem do token, e a lista é sempre filtrada por ele:
    ninguém vê nem apaga favorito de outra pessoa (o id alheio responde 404).
    """

    serializer_class = FavoritoSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Favorito.objects.filter(usuario=self.request.user).select_related('filme')

    def perform_create(self, serializer):
        try:
            serializer.save(usuario=self.request.user)
        except IntegrityError:
            # duas requisições ao mesmo tempo: a restrição do banco barra a segunda
            raise ValidationError({'filme': ['Esse filme já está nos seus favoritos.']})
