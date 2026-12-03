# MangeFlix — back-end (Django REST Framework)

API com cadastro, login (JWT), catálogo de filmes e favoritos por usuário.

## Rodar

```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_movies       # 12 filmes de exemplo (opcional)
python manage.py createsuperuser   # para entrar no /admin/
python manage.py runserver         # http://127.0.0.1:8000
```

Filmes (e pôsteres) também podem ser cadastrados em http://127.0.0.1:8000/admin/.

## Testes

```bash
python manage.py test
```

## Rotas

| Método | Rota | Auth | O que faz |
|---|---|---|---|
| POST | `/api/cadastro/` | não | `{username, email, password, confirmar_senha}` |
| POST | `/api/login/` | não | `{identifier, password}` (usuário ou e-mail) → `{access, refresh, usuario}` |
| GET | `/api/filmes/` | não | lista o catálogo |
| GET | `/api/filmes/{id}/` | não | detalhe |
| GET | `/api/favoritos/` | JWT | favoritos do usuário logado |
| POST | `/api/favoritos/` | JWT | `{filme: id}`; repetido → 400 |
| DELETE | `/api/favoritos/{id}/` | JWT | remove (id do favorito) |

O usuário dos favoritos vem sempre do token, nunca do corpo da requisição.


## Variáveis de ambiente (.env local / Variables na Railway)

| Variável | Exemplo | Para quê |
|---|---|---|
| `DATABASE_URL` | `postgresql://...neon.tech/neondb?sslmode=require` | banco Neon (sem ela, usa SQLite local) |
| `SECRET_KEY` | chave aleatória | segurança do Django |
| `DEBUG` | `True` local, `False` na Railway | modo de depuração |
| `CORS_ALLOWED_ORIGINS` | `https://meu-front.vercel.app` | endereço(s) do front, separados por vírgula |
| `ALLOWED_HOSTS` | `api.meudominio.com` | só se usar domínio próprio (`*.up.railway.app` já vem liberado) |

Gerar uma `SECRET_KEY`:
`python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"`

Local: crie o `.env` ao lado do `manage.py` (veja `.env.example`), rode `python manage.py migrate` e `python manage.py seed_movies`.
**Nunca envie o `.env` para o GitHub** (já está no `.gitignore`).

## Deploy na Railway

1. Suba o projeto no GitHub (sem `.env`).
2. Railway → New Project → Deploy from GitHub repo. Se o `manage.py` estiver numa pasta `backend`, configure *Root Directory* = `/backend`.
3. Em *Variables*, crie `DATABASE_URL`, `SECRET_KEY`, `DEBUG=False` e `CORS_ALLOWED_ORIGINS`.
4. O `Procfile` já inicia o gunicorn. Comando de release (Settings → Deploy → Pre-deploy command): `python manage.py migrate && python manage.py collectstatic --noinput`.
5. Cadastre os filmes: `railway run python manage.py seed_movies` (ou pelo `/admin/`, depois de `createsuperuser`).

⚠ Pôsteres enviados pelo Admin ficam no disco da Railway, que é apagado a cada novo deploy. Para algo permanente, use URL de imagem externa ou um storage (S3/Cloudinary).
