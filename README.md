# Fábrica de Software 2025

## Nome da Equipe
- Thales Pedri

## Tecnologias Utilizadas

### Backend
- **Java 17+** com Spring Boot
- Spring Data JPA
- Banco de dados H2
- REST API (documentação Swagger em `/swagger-ui.html`)

### Frontend
- **Angular**
- TypeScript
- HTML5 + CSS3

---

## Proposta de Projeto

 - Sistema para Escutar Músicas
    - Cadastro de Usuário
    - Cadastro de Música
    - Cadastro de Artistas
    - Cadastro de Gênero
    - Criação de Playlists
    - Controle de Música (Pausar, Voltar, Avançar, Resumir, Volume)
    - Sistema de Busca (Artista, Gênero, Música, Playlist)

---

## Livro Eng Software Moderna
[Eng. Soft Moderna - Requisitos](https://engsoftmoderna.info/cap3.html)

---

## Histórias de Usuário


### Usuário
- Como um usuário, eu gostaria de me cadastrar no sistema, fornecendo meu nome, email e senha, para acessar o sistema.
- Como um usuário, eu gostaria de procurar por músicas utilizando filtros como: nome do artista, nome da música, nome de playlists e gênero musical, para encontrar facilmente o que desejo ouvir.
- Como um usuário, eu gostaria de criar playlists pessoais, adicionando músicas de minha escolha, para organizar minhas preferências musicais.
- Como um usuário, eu gostaria de editar ou excluir minhas playlists, para manter minha biblioteca organizada.
- Como um usuário, eu gostaria de pausar, voltar, avançar, pular segundos e ajustar o volume das músicas, para ter controle total sobre a reprodução.


### Artista
- Como um artista, eu gostaria de me registrar no sistema, fornecendo meu nome e senha, para gerenciar minhas músicas.
- Como um artista, eu gostaria de cadastrar minhas músicas, informando o nome e o gênero, para disponibilizá-las no sistema.
- Como um artista, eu gostaria de editar ou excluir minhas músicas cadastradas, para manter meu catálogo atualizado.


### Administrador
- Como um administrador do sistema, eu gostaria de cadastrar os gêneros musicais disponíveis, para organizar as músicas no sistema.
- Como um administrador do sistema, eu gostaria de editar ou excluir gêneros musicais, para manter a base de dados consistente.
- Como um administrador do sistema, eu gostaria de visualizar e gerenciar os usuários cadastrados, para garantir a segurança e o bom funcionamento do sistema.

---

## Como Executar o Projeto

```bash
# 1. Clone o projeto
git clone https://github.com/thalesnap/fabsoft-thales-2025-1-b.git
cd fabsoft-thales-2025-1-b

# 2. Rode o Backend
cd projfabsoft
./mvnw spring-boot:run

# 3. Rode o Frontend (em outro terminal)
cd projfabsoft-frontend
npm install
ng serve
```

- Frontend: http://localhost:4200
- Backend: http://localhost:8080
- Swagger: http://localhost:8080/swagger-ui.html
- Console do H2: http://localhost:8080/bancodedados
- Requisições de teste da API: `projfabsoft/api.rest` (extensão REST Client do VS Code)

---

## Observações

- A senha é salva com BCrypt e nunca volta nas respostas da API. Usuários criados antes dessa mudança têm a senha em texto puro no banco e precisam ser cadastrados de novo.
- O catálogo do player vem da API pública da Deezer. O frontend chama o backend (`/api/v1/deezer`) e o backend repassa a chamada, porque o navegador não deixa chamar a Deezer direto (CORS). Não precisa de chave.
- A Deezer só libera prévias de 30 segundos, e o link delas vence depois de um tempo. Quando o áudio falha, o player pede um link novo sozinho.
- A busca procura por música, artista e álbum, e as abas mostram playlists e gêneros.
- As músicas curtidas ficam salvas no navegador, uma lista para cada usuário.
- Artista, Gênero, Música e Playlist continuam com API no backend (`projfabsoft/api.rest`), mas o player não usa e ainda não têm telas.
