# 🎬 Filmes OMDb React

Aplicação desenvolvida como desafio do programa +praTi.  
O objetivo é consumir a **API OMDb** para buscar filmes, visualizar detalhes e gerenciar uma lista de favoritos.

---

## 📌 Funcionalidades
- Buscar filmes pelo título  
- Exibir pôster, título e ano  
- Paginação entre resultados  
- Página de detalhes (diretor, elenco, gênero, sinopse, avaliação etc.)  
- Lista de favoritos:  
  - Adicionar ou remover filmes  
  - Persistência no **localStorage**  
- Tratamento de erros e carregamento (spinner e mensagens de erro)

---

## 🛠 Tecnologias
- React  
- React Router DOM  
- Axios  
- OMDb API
  
---

## ⚙️ Como Rodar
1. **Clonar o repositório**
   ```bash
   git clone https://github.com/lucasferreirajaexiste/atividadefilmes.git
   cd atividadefilmes

npm install
VITE_OMDB_API_KEY=SUA_CHAVE_AQUI
npm start

---

🎯 Como Usar

Digite o título de um filme na busca.

Navegue pelos resultados com a paginação.

Clique em um filme para ver detalhes.

Adicione ou remova dos favoritos.

Acesse a página ⭐ Favoritos para ver os filmes salvos.
