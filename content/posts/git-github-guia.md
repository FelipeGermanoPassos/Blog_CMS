---
title: "Git e GitHub: Controle de Versão para Desenvolvedores"
date: "2025-11-01"
excerpt: "Domine Git e GitHub com este guia prático. Aprenda comandos essenciais, workflows e boas práticas para colaboração em equipe."
author: "Roberto Lima"
tags: ["Git", "GitHub", "DevOps", "Version Control"]
coverImage: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&h=400&fit=crop"
---

# Git e GitHub: Controle de Versão para Desenvolvedores

Git é o sistema de controle de versão mais popular do mundo, e GitHub é a plataforma líder para hospedagem de repositórios. Vamos explorar os essenciais!

## Configuração Inicial

```bash
# Configurar nome e email
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"

# Verificar configurações
git config --list
```

## Comandos Básicos

### Iniciar um Repositório

```bash
# Criar novo repositório
git init

# Clonar repositório existente
git clone https://github.com/usuario/repo.git
```

### Workflow Básico

```bash
# Verificar status
git status

# Adicionar arquivos ao staging
git add arquivo.txt
git add .  # Adiciona todos os arquivos

# Fazer commit
git commit -m "Mensagem descritiva"

# Enviar para remoto
git push origin main
```

## Branches

Branches permitem trabalhar em features isoladas:

```bash
# Criar nova branch
git branch feature/nova-funcionalidade

# Mudar para a branch
git checkout feature/nova-funcionalidade

# Criar e mudar em um comando
git checkout -b feature/outra-funcionalidade

# Listar branches
git branch -a

# Deletar branch local
git branch -d nome-da-branch
```

## Merge e Rebase

### Merge

```bash
# Fazer merge da feature na main
git checkout main
git merge feature/nova-funcionalidade
```

### Rebase

```bash
# Rebase mantém histórico linear
git checkout feature/nova-funcionalidade
git rebase main
```

## Trabalhando com Remotes

```bash
# Adicionar remote
git remote add origin https://github.com/usuario/repo.git

# Ver remotes
git remote -v

# Buscar alterações
git fetch origin

# Puxar e fazer merge
git pull origin main

# Push forçado (cuidado!)
git push -f origin main
```

## Desfazendo Mudanças

### Unstage

```bash
# Remover do staging
git reset HEAD arquivo.txt
```

### Desfazer Commits

```bash
# Desfazer último commit (mantém mudanças)
git reset --soft HEAD~1

# Desfazer último commit (descarta mudanças)
git reset --hard HEAD~1

# Reverter commit criando novo
git revert HEAD
```

### Descartar Mudanças

```bash
# Descartar mudanças em arquivo
git checkout -- arquivo.txt

# Descartar todas as mudanças
git reset --hard
```

## Stash - Guardar Temporariamente

```bash
# Guardar mudanças
git stash

# Listar stashes
git stash list

# Aplicar último stash
git stash pop

# Aplicar stash específico
git stash apply stash@{0}
```

## Tags

```bash
# Criar tag
git tag v1.0.0

# Criar tag anotada
git tag -a v1.0.0 -m "Versão 1.0.0"

# Listar tags
git tag

# Push tags
git push origin --tags
```

## GitHub Workflow

### Pull Requests

1. Fork do repositório
2. Clone do seu fork
3. Criar branch
4. Fazer mudanças e commits
5. Push para seu fork
6. Abrir Pull Request

```bash
# Exemplo completo
git clone https://github.com/seu-usuario/projeto.git
cd projeto
git checkout -b feature/minha-feature
# ... fazer mudanças ...
git add .
git commit -m "Adiciona nova feature"
git push origin feature/minha-feature
```

### GitHub Actions

Exemplo de CI/CD:

```yaml
# .github/workflows/ci.yml
name: CI

on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: "18"
      - run: npm install
      - run: npm test
```

## Boas Práticas

### Mensagens de Commit

```bash
# ✅ Bom
git commit -m "feat: adiciona validação de email"
git commit -m "fix: corrige bug no login"
git commit -m "docs: atualiza README"

# ❌ Ruim
git commit -m "mudanças"
git commit -m "fix"
```

### Conventional Commits

- `feat`: Nova feature
- `fix`: Correção de bug
- `docs`: Documentação
- `style`: Formatação
- `refactor`: Refatoração
- `test`: Testes
- `chore`: Manutenção

### Gitignore

```bash
# .gitignore
node_modules/
.env
dist/
*.log
.DS_Store
```

## Comandos Avançados

### Log Personalizado

```bash
# Log formatado
git log --oneline --graph --all

# Log de um arquivo
git log -p arquivo.txt

# Ver quem mudou cada linha
git blame arquivo.txt
```

### Cherry-pick

```bash
# Aplicar commit específico
git cherry-pick abc123
```

### Reflog

```bash
# Ver histórico de mudanças de HEAD
git reflog

# Recuperar commit "perdido"
git reset --hard abc123
```

## Resolução de Conflitos

```bash
# Durante merge/rebase com conflitos
# 1. Editar arquivos conflitantes
# 2. Adicionar ao staging
git add arquivo-resolvido.txt

# 3. Continuar merge/rebase
git rebase --continue
# ou
git merge --continue
```

## Dicas Úteis

1. ✅ Faça commits pequenos e frequentes
2. ✅ Escreva mensagens descritivas
3. ✅ Use branches para features
4. ✅ Mantenha main/master sempre estável
5. ✅ Revise código antes de merge
6. ✅ Use .gitignore desde o início
7. ✅ Faça backup remoto regularmente

## Recursos Úteis

- 📚 [Pro Git Book](https://git-scm.com/book/pt-br/v2)
- 🎮 [Learn Git Branching](https://learngitbranching.js.org/)
- 📖 [GitHub Docs](https://docs.github.com/)

## Conclusão

Git e GitHub são ferramentas essenciais para qualquer desenvolvedor. Dominar esses conceitos melhora:

- 🤝 Colaboração em equipe
- 📊 Rastreamento de mudanças
- 🔄 Workflow de desenvolvimento
- 🚀 Produtividade geral

Pratique regularmente e você se tornará proficiente em pouco tempo!
