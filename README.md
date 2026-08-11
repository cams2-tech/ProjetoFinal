# Descrição do Domínio

## Integrantes da equipe

* Clésio Arthur Mendes Saraiva
* Eduardo William Sousa
* Lucas Dutra Torres
* Maicon Suel Pereira dos Santos
* Matheus Teixeira Oliveira

## Tema do sistema

Site que apresenta eventos históricos de forma dinâmica através das páginas.

## Usuários

O sistema é destinado para qualquer pessoa que acesse a página, com foco em estudantes, para fins didáticos. Além disso, há outro tipo de usuário, que é o usuário Admnistrador, ele é quem faz o CRUD das postagens.

## Problema que o sistema resolve

O sistema visa facilitar o acesso a diversos conteúdos relacionados à história, reunindo em um único lugar diferentes fatos e eventos ocorridos ao redor do mundo.

# Modelo Conceitual

https://github.com/cams2-tech/ProjetoFinal/blob/main/db/Conceitual.png

## Explicação de Entidades

**Administrador**: O Administrador é o único usuário que faz login no sistema, precisando colocar os seguintes dados de identificação: "cpf" é a chave primária; nome do administrador; email do administrador, é pelo email que se autentica um administrador, permitindo que ele exerça sua função; senha de login do admnistrador. Um admnistrador é responsável pelas postagens, tendo a permissão de criar, editar, e deletar postagens, que poderão ser vistas por qualquer um que acesse o site.

**Postagem Padrão**: A postagem padrão é a fórmula na qual as postagens serão postadas no site, podendo ser acessadas na página inicial pelo scroll de passagem do tempo ou pesquisando, de forma individual. A postagem padrão tem os seguintes atributos: id, é a chave primária; titulo; imagem (1, n), as imagens que serão usadas no post; conteudo, o que está no post; data, a data de postagem; autor, o nome do autor (chave estrangeira); descricao, uma breve descrição do post, para facilitar na pesquisa. 

**Postagem Curta**: Essa é aquela postagem que fica na aba de "Curiosidades", ela precisa ser curta para que possa ficar passando rápido, tipo um doomscrolling. A postagem tem os seguintes atributos: id, chave primária; titulo; conteúdo, mais curto; data, data de postagem; imagem, diferente da postagem padrão, essa deve ter apenas uma; autor, o nome do autor (chave estrangeira).

**Relacionamentos**: Os relacionamentos são apenas do administrador para as postagens, o administrador administra várias postagens (padrões ou curtas), uma postagem pode ser administrada por vários administradores.

# Modelo Lógico e Físico

## Link do schema.prisma
https://github.com/cams2-tech/ProjetoFinal/blob/main/prima/schema.prisma

## link do seed.js
https://github.com/cams2-tech/ProjetoFinal/blob/main/prima/seed.js

##





