# 🐾 AdotaPet — Plataforma de Adoção Responsável

Aplicação front-end desenvolvida em **React** como projeto de MVP da disciplina de Desenvolvimento Front-end Avançado. O sistema conecta pessoas interessadas em adotar animais resgatados, permitindo filtrar animais por espécie, pesquisar por nome, raça ou cidade, visualizar informações de saúde e enviar uma solicitação de adoção.

## ✨ Funcionalidades

- **Página Inicial:** Apresentação do propósito da plataforma e vitrine com pets em destaque.
- **Catálogo com Filtros e Busca:** Listagem completa carregada a partir de dados simulados (`pets.json`), com filtro por espécie (*Cachorro*, *Gato*, *Todos*) e busca em tempo real.
- **Detalhes e Formulário de Adoção:** Página dinâmica por ID do animal com dicas flutuantes (*tooltips*), validação de formulário e alertas visuais de feedback.
- **Rota 404:** Tratamento amigável para URLs inexistentes.
- **Design Responsivo:** Interface adaptada para desktop, tablet e dispositivos móveis.

## 🗂️ Estrutura de Pastas

```text
src/
├── components/   # Componentes reutilizáveis (Cabecalho, CartaoPet, BotaoAcao, AlertaFeedback, DicaFlutuante)
├── data/         # Arquivo JSON simulando os dados da API (pets.json)
├── pages/        # Páginas da aplicação (Inicio, Catalogo, DetalhesPet, PaginaNaoEncontrada)
├── App.jsx       # Configuração das rotas com React Router
├── index.css     # Variáveis de tema e estilos globais
└── main.jsx      # Ponto de entrada da aplicação