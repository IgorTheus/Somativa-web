from django.core.management.base import BaseCommand

from api.models import Filme

FILMES = [
    ('Sol de Concreto', 'Drama', 2021, 'Numa cidade que nunca para, uma eletricista reencontra o irmão que deixou tudo para trás.'),
    ('A Última Sessão', 'Drama', 2019, 'O dono de um cinema de bairro tem uma noite para decidir se fecha as portas.'),
    ('Horizonte Partido', 'Ficção científica', 2023, 'Uma tripulação percebe que o mapa estelar está sendo reescrito durante a viagem.'),
    ('Mesa para Dois', 'Romance', 2022, 'Dois chefs rivais dividem a mesma cozinha por causa de uma reforma que não termina.'),
    ('Noite Elétrica', 'Suspense', 2020, 'Um apagão revela que alguém no prédio sabia exatamente quando a luz iria acabar.'),
    ('Fita Cassete', 'Documentário', 2018, 'Memórias de uma cidade contadas por quem gravava a própria voz nos anos 80.'),
    ('O Barco Vermelho', 'Aventura', 2017, 'Três irmãos descem um rio em busca da herança escondida pelo avô.'),
    ('Riso de Domingo', 'Comédia', 2024, 'Uma família tenta manter a tradição do almoço apesar de todos terem brigado.'),
    ('Quadra 9', 'Esporte', 2021, 'Um time de várzea ganha a chance de jogar a final no estádio da cidade.'),
    ('Linha 4', 'Suspense', 2022, 'Uma passageira do último metrô percebe que o trem não está parando nas estações.'),
    ('Verde Pálido', 'Fantasia', 2016, 'Uma jardineira descobre que as plantas do bairro guardam segredos de quem passou por lá.'),
    ('Maré Baixa', 'Drama', 2025, 'Numa vila de pescadores, a chegada de uma estranha muda o que todos sabiam do mar.'),
]


class Command(BaseCommand):
    help = 'Cadastra filmes fictícios de exemplo (não duplica se rodar de novo).'

    def handle(self, *args, **opts):
        criados = 0
        for titulo, genero, ano, sinopse in FILMES:
            _, novo = Filme.objects.get_or_create(
                titulo=titulo,
                defaults={'genero': genero, 'ano_lancamento': ano, 'sinopse': sinopse},
            )
            criados += novo
        self.stdout.write(self.style.SUCCESS(f'{criados} filme(s) criado(s); total {Filme.objects.count()}.'))
