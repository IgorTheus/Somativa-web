import re

from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.db.models import Q
from rest_framework import serializers

from .models import Favorito, Filme

User = get_user_model()

NOME_USUARIO_RE = re.compile(r'^[A-Za-z0-9._-]{3,20}$')


class UsuarioSerializer(serializers.ModelSerializer):
    """Dados públicos do usuário (nunca inclui a senha)."""

    class Meta:
        model = User
        fields = ['id', 'username', 'email']
        read_only_fields = fields


class CadastroSerializer(serializers.Serializer):
    """Cria um usuário (modelo nativo do Django) com nome de usuário, e-mail e senha."""

    username = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, trim_whitespace=False)
    confirmar_senha = serializers.CharField(write_only=True, trim_whitespace=False)

    def validate_username(self, value):
        value = value.strip()
        if not NOME_USUARIO_RE.match(value):
            raise serializers.ValidationError(
                'Use de 3 a 20 caracteres: letras, números, ponto, hífen ou sublinhado (sem espaços).'
            )
        if User.objects.filter(username__iexact=value).exists():
            raise serializers.ValidationError('Esse nome de usuário já está em uso.')
        return value

    def validate_email(self, value):
        value = value.strip().lower()
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError('Esse e-mail já tem uma conta.')
        return value

    def validate_password(self, value):
        try:
            validate_password(value)
        except Exception as exc:  # DjangoValidationError → mensagens do validador
            raise serializers.ValidationError(list(getattr(exc, 'messages', [str(exc)])))
        return value

    def validate(self, attrs):
        if attrs['password'] != attrs['confirmar_senha']:
            raise serializers.ValidationError({'confirmar_senha': ['As senhas não são iguais.']})
        return attrs

    def create(self, validated_data):
        # create_user guarda a senha com hash (nunca em texto puro)
        return User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
        )


class LoginSerializer(serializers.Serializer):
    """Entrada do login: `identifier` pode ser o nome de usuário OU o e-mail."""

    identifier = serializers.CharField()
    password = serializers.CharField(write_only=True, trim_whitespace=False)


class FilmeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Filme
        fields = ['id', 'titulo', 'sinopse', 'genero', 'ano_lancamento', 'imagem']
        read_only_fields = fields


class FavoritoSerializer(serializers.ModelSerializer):
    """
    Escrita: recebe só o id do filme  ({"filme": 3}).
    Leitura: devolve o filme completo dentro do favorito.
    O usuário NUNCA vem do corpo da requisição: é o usuário autenticado.
    """

    filme = serializers.PrimaryKeyRelatedField(queryset=Filme.objects.all())

    class Meta:
        model = Favorito
        fields = ['id', 'filme', 'data_favoritado']
        read_only_fields = ['id', 'data_favoritado']

    def validate_filme(self, filme):
        usuario = self.context['request'].user
        if Favorito.objects.filter(usuario=usuario, filme=filme).exists():
            raise serializers.ValidationError('Esse filme já está nos seus favoritos.')
        return filme

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data['filme'] = FilmeSerializer(instance.filme, context=self.context).data
        return data
