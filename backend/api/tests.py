from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Favorito, Filme

User = get_user_model()


class AuthTests(APITestCase):
    def test_cadastro_cria_usuario(self):
        r = self.client.post('/api/cadastro/', {
            'username': 'ana', 'email': 'ana@ex.com',
            'password': 'senha1234', 'confirmar_senha': 'senha1234',
        })
        self.assertEqual(r.status_code, 201)
        self.assertNotIn('password', r.data)
        self.assertTrue(User.objects.filter(username='ana').exists())

    def test_cadastro_senhas_diferentes(self):
        r = self.client.post('/api/cadastro/', {
            'username': 'ana', 'email': 'ana@ex.com',
            'password': 'senha1234', 'confirmar_senha': 'outra1234',
        })
        self.assertEqual(r.status_code, 400)
        self.assertIn('confirmar_senha', r.data)

    def test_cadastro_email_duplicado(self):
        User.objects.create_user('bia', 'ana@ex.com', 'senha1234')
        r = self.client.post('/api/cadastro/', {
            'username': 'ana', 'email': 'ANA@ex.com',
            'password': 'senha1234', 'confirmar_senha': 'senha1234',
        })
        self.assertEqual(r.status_code, 400)
        self.assertIn('email', r.data)

    def test_login_por_usuario_e_por_email(self):
        User.objects.create_user('ana', 'ana@ex.com', 'senha1234')
        for ident in ('ana', 'ana@ex.com'):
            r = self.client.post('/api/login/', {'identifier': ident, 'password': 'senha1234'})
            self.assertEqual(r.status_code, 200, ident)
            self.assertIn('access', r.data)

    def test_login_invalido(self):
        User.objects.create_user('ana', 'ana@ex.com', 'senha1234')
        r = self.client.post('/api/login/', {'identifier': 'ana', 'password': 'errada'})
        self.assertEqual(r.status_code, 401)


class FilmesTests(APITestCase):
    def setUp(self):
        self.f = Filme.objects.create(titulo='Teste', sinopse='x', genero='Drama', ano_lancamento=2020)

    def test_lista_e_detalhe_publicos(self):
        self.assertEqual(self.client.get('/api/filmes/').status_code, 200)
        r = self.client.get(f'/api/filmes/{self.f.id}/')
        self.assertEqual(r.data['titulo'], 'Teste')


class FavoritosTests(APITestCase):
    def setUp(self):
        self.ana = User.objects.create_user('ana', 'ana@ex.com', 'senha1234')
        self.bia = User.objects.create_user('bia', 'bia@ex.com', 'senha1234')
        self.f = Filme.objects.create(titulo='Teste', sinopse='x', genero='Drama', ano_lancamento=2020)

    def entrar(self, ident):
        r = self.client.post('/api/login/', {'identifier': ident, 'password': 'senha1234'})
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {r.data['access']}")

    def test_exige_login(self):
        self.assertEqual(self.client.get('/api/favoritos/').status_code, 401)
        self.assertEqual(self.client.post('/api/favoritos/', {'filme': self.f.id}).status_code, 401)

    def test_adicionar_listar_remover(self):
        self.entrar('ana')
        r = self.client.post('/api/favoritos/', {'filme': self.f.id})
        self.assertEqual(r.status_code, 201)
        self.assertEqual(r.data['filme']['titulo'], 'Teste')
        lista = self.client.get('/api/favoritos/')
        self.assertEqual(len(lista.data), 1)
        self.assertEqual(self.client.delete(f"/api/favoritos/{r.data['id']}/").status_code, 204)
        self.assertEqual(len(self.client.get('/api/favoritos/').data), 0)

    def test_nao_duplica(self):
        self.entrar('ana')
        self.client.post('/api/favoritos/', {'filme': self.f.id})
        r = self.client.post('/api/favoritos/', {'filme': self.f.id})
        self.assertEqual(r.status_code, 400)
        self.assertEqual(Favorito.objects.count(), 1)

    def test_cada_usuario_ve_so_os_seus(self):
        Favorito.objects.create(usuario=self.ana, filme=self.f)
        self.entrar('bia')
        self.assertEqual(len(self.client.get('/api/favoritos/').data), 0)

    def test_nao_remove_favorito_alheio(self):
        fav = Favorito.objects.create(usuario=self.ana, filme=self.f)
        self.entrar('bia')
        self.assertEqual(self.client.delete(f'/api/favoritos/{fav.id}/').status_code, 404)
        self.assertTrue(Favorito.objects.filter(id=fav.id).exists())

    def test_usuario_no_corpo_e_ignorado(self):
        self.entrar('bia')
        self.client.post('/api/favoritos/', {'filme': self.f.id, 'usuario': self.ana.id})
        self.assertEqual(Favorito.objects.get().usuario, self.bia)

    def test_persiste_apos_novo_login(self):
        self.entrar('ana')
        self.client.post('/api/favoritos/', {'filme': self.f.id})
        self.client.credentials()
        self.entrar('ana')
        self.assertEqual(len(self.client.get('/api/favoritos/').data), 1)
