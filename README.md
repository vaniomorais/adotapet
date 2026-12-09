# AdotaPet — Plataforma de Adoção Responsável

Aplicação front-end desenvolvida em **React** como projeto de MVP da disciplina de Desenvolvimento Front-end Avançado. O sistema conecta pessoas interessadas em adotar animais resgatados, permitindo filtrar animais por espécie, pesquisar por nome, raça ou cidade, visualizar informações de saúde e enviar uma solicitação de adoção.

##  Funcionalidades

- **Página Inicial:** Apresentação do propósito da plataforma e vitrine com pets em destaque.
- **Catálogo com Filtros e Busca:** Listagem completa carregada a partir de dados simulados (`pets.json`), com filtro por espécie (*Cachorro*, *Gato*, *Todos*) e busca em tempo real.
- **Detalhes e Formulário de Adoção:** Página dinâmica por ID do animal com dicas flutuantes (*tooltips*), validação de formulário e alertas visuais de feedback.
- **Rota 404:** Tratamento amigável para URLs inexistentes.
- **Design Responsivo:** Interface adaptada para desktop, tablet e dispositivos móveis.

## Como executar o projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- Git

### Instalação e execução
1. Clone o repositório:
   ```bash
   git clone https://github.com/vaniomorais/adotapet
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd adotapet
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Abra no navegador o endereço exibido no terminal (normalmente `http://localhost:5173`).

##  Estrutura de Pastas
```text
src/
├── components/   # Componentes reutilizáveis (Cabecalho, CartaoPet, BotaoAcao, AlertaFeedback, DicaFlutuante)
├── data/         # Arquivo JSON simulando os dados da API (pets.json)
├── pages/        # Páginas da aplicação (Inicio, Catalogo, DetalhesPet, PaginaNaoEncontrada)
├── App.jsx       # Configuração das rotas com React Router
├── index.css     # Variáveis de tema e estilos globais
└── main.jsx      # Ponto de entrada da aplicação
