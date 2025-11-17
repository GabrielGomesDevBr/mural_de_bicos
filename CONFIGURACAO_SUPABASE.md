# Configuração do Supabase - Mural dos Bicos

## Passo 1: Criar conta no Supabase

1. Acesse https://supabase.com
2. Clique em "Start your project"
3. Faça login com GitHub ou email
4. Clique em "New Project"

## Passo 2: Criar o projeto

1. Escolha um nome para o projeto: `mural-dos-bicos`
2. Crie uma senha forte para o banco (anote em local seguro!)
3. Escolha a região mais próxima (ex: South America - São Paulo)
4. Clique em "Create new project"
5. Aguarde 2-3 minutos enquanto o projeto é criado

## Passo 3: Criar a tabela no banco de dados

1. No menu lateral, clique em "SQL Editor"
2. Clique em "New query"
3. Cole o seguinte código SQL:

```sql
-- Criar tabela de anúncios
CREATE TABLE anuncios (
  id BIGSERIAL PRIMARY KEY,
  tipo TEXT NOT NULL CHECK (tipo IN ('trabalhador', 'contratante')),
  nome TEXT NOT NULL,
  telefone TEXT NOT NULL,
  categoria TEXT NOT NULL,
  descricao TEXT NOT NULL,
  valor DECIMAL(10, 2) NOT NULL,
  cidade TEXT NOT NULL,
  bairro TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE anuncios ENABLE ROW LEVEL SECURITY;

-- Criar política para permitir leitura pública
CREATE POLICY "Qualquer um pode ver anúncios"
  ON anuncios
  FOR SELECT
  USING (true);

-- Criar política para permitir inserção pública
CREATE POLICY "Qualquer um pode criar anúncios"
  ON anuncios
  FOR INSERT
  WITH CHECK (true);

-- Criar índices para melhorar performance
CREATE INDEX idx_anuncios_tipo ON anuncios(tipo);
CREATE INDEX idx_anuncios_categoria ON anuncios(categoria);
CREATE INDEX idx_anuncios_cidade ON anuncios(cidade);
CREATE INDEX idx_anuncios_created_at ON anuncios(created_at DESC);
```

4. Clique em "Run" (ou pressione Ctrl+Enter)
5. Você deve ver a mensagem "Success. No rows returned"

## Passo 4: Obter as credenciais

1. No menu lateral, clique em "Settings" (ícone de engrenagem)
2. Clique em "API"
3. Você verá duas informações importantes:
   - **Project URL**: algo como `https://xxxxxxxxxxxxx.supabase.co`
   - **anon public key**: uma chave longa começando com `eyJ...`

## Passo 5: Configurar no projeto React

1. Na pasta raiz do projeto, crie um arquivo `.env`:

```bash
VITE_SUPABASE_URL=cole_aqui_a_project_url
VITE_SUPABASE_ANON_KEY=cole_aqui_a_anon_key
```

2. Substitua os valores pelas credenciais que você copiou

3. Salve o arquivo

## Passo 6: Testar a aplicação

1. No terminal, execute:

```bash
npm run dev
```

2. Acesse http://localhost:5173
3. Tente cadastrar um anúncio de teste
4. Verifique se aparece na listagem

## Verificar se funcionou

1. No Supabase, vá em "Table Editor"
2. Clique na tabela "anuncios"
3. Você deve ver os dados que cadastrou!

## Problemas comuns

**Erro: "relation 'anuncios' does not exist"**
- Você esqueceu de executar o SQL para criar a tabela
- Execute novamente o código SQL do Passo 3

**Erro: "Invalid API key"**
- Verifique se copiou corretamente a chave no arquivo .env
- Certifique-se de que o arquivo se chama exatamente `.env`
- Reinicie o servidor (Ctrl+C e `npm run dev` novamente)

**Não consigo inserir dados**
- Verifique se as políticas RLS foram criadas
- Execute novamente todo o código SQL do Passo 3

## Dicas

- O plano gratuito do Supabase é suficiente para este projeto
- Você pode visualizar e editar dados diretamente no "Table Editor"
- Para limpar dados de teste, use o Table Editor para deletar registros
