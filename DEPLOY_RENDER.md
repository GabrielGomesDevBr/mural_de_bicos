# Deploy no Render - Mural dos Bicos

## Pré-requisitos

1. Conta no GitHub
2. Conta no Render (https://render.com)
3. Projeto já configurado com Supabase funcionando localmente

## Passo 1: Preparar o projeto para produção

O projeto já está configurado! Apenas certifique-se de que:

1. O arquivo `.env` está no `.gitignore` (já está)
2. As credenciais do Supabase estão corretas em `.env`

## Passo 2: Criar repositório no GitHub

1. Acesse https://github.com
2. Clique em "New repository"
3. Nome: `mural-dos-bicos`
4. Deixe como Public
5. NÃO marque "Initialize with README" (já temos um)
6. Clique em "Create repository"

## Passo 3: Fazer push do código

No terminal, execute:

```bash
git init
git add .
git commit -m "Initial commit - Mural dos Bicos"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/mural-dos-bicos.git
git push -u origin main
```

(Substitua `SEU_USUARIO` pelo seu usuário do GitHub)

## Passo 4: Configurar no Render

1. Acesse https://render.com e faça login
2. Clique em "New +" no topo
3. Selecione "Static Site"
4. Clique em "Connect account" para conectar ao GitHub
5. Autorize o Render a acessar seus repositórios
6. Encontre e selecione o repositório `mural-dos-bicos`
7. Clique em "Connect"

## Passo 5: Configurar o build

Preencha os campos:

- **Name**: `mural-dos-bicos` (ou o nome que preferir)
- **Branch**: `main`
- **Root Directory**: deixe vazio
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`

## Passo 6: Adicionar variáveis de ambiente

1. Role até a seção "Environment Variables"
2. Clique em "Add Environment Variable"
3. Adicione as duas variáveis:

   **Primeira variável:**
   - Key: `VITE_SUPABASE_URL`
   - Value: (cole sua URL do Supabase)

   **Segunda variável:**
   - Key: `VITE_SUPABASE_ANON_KEY`
   - Value: (cole sua chave anon do Supabase)

## Passo 7: Fazer o deploy

1. Clique em "Create Static Site"
2. Aguarde 2-5 minutos enquanto o Render faz o build
3. Quando aparecer "Your site is live", clique no link

## Seu site estará no ar!

O link será algo como: `https://mural-dos-bicos.onrender.com`

## Atualizações futuras

Sempre que você fizer alterações no código e der push para o GitHub:

```bash
git add .
git commit -m "Descrição da alteração"
git push
```

O Render detectará automaticamente e fará o deploy da nova versão!

## Problemas comuns

**Build falhou**
- Verifique se as variáveis de ambiente foram adicionadas corretamente
- Veja os logs de erro clicando em "Logs"

**Site carrega mas não mostra dados**
- Verifique se as variáveis VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY estão corretas
- Abra o console do navegador (F12) para ver erros

**Erro 404 ao recarregar página**
- Adicione um arquivo `_redirects` na pasta `public` com conteúdo: `/* /index.html 200`
- (Vou criar esse arquivo agora)

## Plano gratuito

O plano gratuito do Render tem algumas limitações:
- Site pode "dormir" após 15 minutos de inatividade
- Primeira visita pode levar ~30 segundos para "acordar"
- Totalmente suficiente para projetos acadêmicos!

## Customizar domínio (opcional)

Se quiser um domínio customizado:
1. Vá em Settings do seu site
2. Clique em "Custom Domains"
3. Adicione seu domínio (se tiver um)
