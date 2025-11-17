# Estrutura do Banco de Dados

## Tabela: anuncios

| Campo       | Tipo                | Obrigatório | Descrição                                    | Exemplo                    |
|-------------|---------------------|-------------|----------------------------------------------|----------------------------|
| id          | BIGSERIAL           | Sim (auto)  | ID único do anúncio                          | 1, 2, 3...                 |
| tipo        | TEXT                | Sim         | Tipo: "trabalhador" ou "contratante"         | "trabalhador"              |
| nome        | TEXT                | Sim         | Nome da pessoa                               | "João Silva"               |
| telefone    | TEXT                | Sim         | Telefone/WhatsApp                            | "(11) 99999-9999"          |
| categoria   | TEXT                | Sim         | Categoria do serviço                         | "Limpeza"                  |
| descricao   | TEXT                | Sim         | Descrição detalhada                          | "Faço limpeza residencial" |
| valor       | DECIMAL(10,2)       | Sim         | Valor em reais                               | 30.00                      |
| cidade      | TEXT                | Sim         | Cidade                                       | "São Paulo"                |
| bairro      | TEXT                | Sim         | Bairro                                       | "Centro"                   |
| created_at  | TIMESTAMP WITH TZ   | Sim (auto)  | Data/hora de criação                         | 2024-11-17 10:30:00        |

## Validações (CHECK constraints)

- **tipo**: Deve ser exatamente "trabalhador" ou "contratante"

## Índices (para performance)

- idx_anuncios_tipo (tipo)
- idx_anuncios_categoria (categoria)
- idx_anuncios_cidade (cidade)
- idx_anuncios_created_at (created_at DESC)

## Políticas de Segurança (RLS)

### Leitura (SELECT)
- ✅ Qualquer pessoa pode ver todos os anúncios
- Sem necessidade de autenticação

### Escrita (INSERT)
- ✅ Qualquer pessoa pode criar anúncios
- Sem necessidade de autenticação

### Atualização (UPDATE)
- ❌ Não permitido (anúncios não podem ser editados)

### Exclusão (DELETE)
- ❌ Não permitido (anúncios não podem ser deletados)
- Para remover, use o Table Editor do Supabase manualmente

## Categorias válidas

1. Limpeza
2. Jardinagem
3. Pequenos reparos
4. Mudanças/Carretos
5. Ajudante geral
6. Cuidador
7. Outros

## Exemplo de dados

### Anúncio de Trabalhador
```json
{
  "id": 1,
  "tipo": "trabalhador",
  "nome": "Maria Santos",
  "telefone": "(11) 98765-4321",
  "categoria": "Limpeza",
  "descricao": "Tenho 5 anos de experiência em limpeza residencial e comercial. Trabalho com produtos próprios.",
  "valor": 35.00,
  "cidade": "São Paulo",
  "bairro": "Vila Mariana",
  "created_at": "2024-11-17T10:30:00Z"
}
```

### Anúncio de Contratante
```json
{
  "id": 2,
  "tipo": "contratante",
  "nome": "Pedro Oliveira",
  "telefone": "(11) 91234-5678",
  "categoria": "Jardinagem",
  "descricao": "Preciso de alguém para cuidar do jardim da minha casa. Serviço pontual de poda e limpeza.",
  "valor": 100.00,
  "cidade": "São Paulo",
  "bairro": "Pinheiros",
  "created_at": "2024-11-17T11:15:00Z"
}
```

## Queries SQL úteis

### Ver todos os anúncios
```sql
SELECT * FROM anuncios ORDER BY created_at DESC;
```

### Ver apenas trabalhadores
```sql
SELECT * FROM anuncios WHERE tipo = 'trabalhador' ORDER BY created_at DESC;
```

### Ver anúncios de limpeza
```sql
SELECT * FROM anuncios WHERE categoria = 'Limpeza' ORDER BY created_at DESC;
```

### Ver anúncios por valor máximo
```sql
SELECT * FROM anuncios WHERE valor <= 50.00 ORDER BY valor ASC;
```

### Ver anúncios de uma cidade
```sql
SELECT * FROM anuncios WHERE cidade ILIKE '%São Paulo%' ORDER BY created_at DESC;
```

### Contar anúncios por categoria
```sql
SELECT categoria, COUNT(*) as total
FROM anuncios
GROUP BY categoria
ORDER BY total DESC;
```

### Contar trabalhadores vs contratantes
```sql
SELECT tipo, COUNT(*) as total
FROM anuncios
GROUP BY tipo;
```

## Backup e manutenção

### Limpar anúncios antigos (manual, via SQL Editor)
```sql
-- Deletar anúncios com mais de 30 dias
DELETE FROM anuncios WHERE created_at < NOW() - INTERVAL '30 days';
```

### Exportar dados
No Supabase:
1. Vá em Table Editor
2. Selecione a tabela "anuncios"
3. Clique em "..." (menu)
4. Selecione "Export as CSV"

## Limitações do plano gratuito Supabase

- ✅ 500 MB de armazenamento (mais que suficiente!)
- ✅ 2 GB de transferência/mês
- ✅ 50.000 requisições/mês
- ✅ Tempo de inatividade: database nunca pausa

Para um projeto acadêmico, essas limitações são mais que suficientes!
