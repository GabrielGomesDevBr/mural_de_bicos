# Mural dos Bicos

Aplicação web para conectar trabalhadores que procuram bicos com pessoas que precisam de mão de obra temporária.

**Projeto acadêmico** - Engenharia de Software - ODS 1 (Erradicação da Pobreza)

## Sobre o projeto

O Mural dos Bicos é uma plataforma simples e intuitiva que permite:
- Trabalhadores cadastrarem seus serviços e valores
- Contratantes anunciarem necessidades de mão de obra
- Filtros por categoria, valor, localização
- Contato direto via WhatsApp

## Tecnologias utilizadas

- **React** - Interface do usuário
- **Vite** - Build tool
- **Tailwind CSS** - Estilização
- **Supabase** - Banco de dados PostgreSQL
- **Render** - Hospedagem

## Como executar localmente

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar Supabase

Siga as instruções detalhadas no arquivo [CONFIGURACAO_SUPABASE.md](CONFIGURACAO_SUPABASE.md)

Resumo:
1. Crie conta no Supabase
2. Crie um novo projeto
3. Execute o SQL para criar a tabela
4. Copie as credenciais (URL e chave)

### 3. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_SUPABASE_URL=sua_url_aqui
VITE_SUPABASE_ANON_KEY=sua_chave_aqui
```

### 4. Executar

```bash
npm run dev
```

Acesse http://localhost:5173

## Deploy

Para fazer deploy no Render, siga as instruções em [DEPLOY_RENDER.md](DEPLOY_RENDER.md)

## Estrutura do projeto

```
src/
├── components/
│   ├── FormularioCadastro.jsx  # Formulário para criar anúncios
│   ├── ListaAnuncios.jsx        # Lista de anúncios
│   └── CardAnuncio.jsx          # Card individual de anúncio
├── supabaseClient.js            # Configuração do Supabase
├── App.jsx                      # Componente principal
└── main.jsx                     # Entry point
```

## Funcionalidades

- Cadastro de anúncios (trabalhador ou contratante)
- Listagem de anúncios em tempo real
- Filtros por:
  - Tipo (trabalhador/contratante)
  - Categoria do serviço
  - Valor máximo
  - Cidade
- Contato direto via WhatsApp
- Interface responsiva
- Sem necessidade de autenticação

## Categorias disponíveis

- Limpeza
- Jardinagem
- Pequenos reparos
- Mudanças/Carretos
- Ajudante geral
- Cuidador
- Outros

## Licença

Projeto acadêmico - Livre para uso educacional
