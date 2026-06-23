# 🚀 Guia Rápido: Publicar no GitHub Pages

## Passo a Passo

### 1. Criar Repositório no GitHub

```bash
# Abra https://github.com/new
# Nome: site-casamento-elaine-josue
# Tipo: Public
# Clique em "Create repository"
```

### 2. Configurar Git Localmente

```bash
cd /home/ubuntu/site-casamento-elaine-josue

# Inicializar Git
git init
git add .
git commit -m "Inicial: Site de casamento"

# Adicionar repositório remoto (substitua seu-usuario)
git remote add origin https://github.com/seu-usuario/site-casamento-elaine-josue.git

# Renomear branch para main
git branch -M main

# Fazer push
git push -u origin main
```

### 3. Configurar GitHub Pages

1. Vá para: `https://github.com/seu-usuario/site-casamento-elaine-josue/settings`
2. Clique em **Pages** (na barra lateral)
3. Em "Source", selecione:
   - Branch: `main`
   - Pasta: `/ (root)`
4. Clique em **Save**

### 4. Build e Deploy

```bash
# Fazer build do projeto
pnpm build

# Adicionar arquivos de build
git add dist
git commit -m "Build: Site compilado"
git push
```

### 5. Acessar o Site

Seu site estará em:
```
https://seu-usuario.github.io/site-casamento-elaine-josue
```

## ✅ Checklist

- [ ] Repositório criado no GitHub
- [ ] Git inicializado e conectado ao repositório
- [ ] Fotos do carrossel adicionadas
- [ ] Informações do local atualizadas
- [ ] Dados do PIX configurados
- [ ] Site testado localmente (`pnpm dev`)
- [ ] Build realizado (`pnpm build`)
- [ ] Código enviado para GitHub (`git push`)
- [ ] GitHub Pages configurado
- [ ] Site acessível em `https://seu-usuario.github.io/site-casamento-elaine-josue`

## 🎯 Dicas

- **Testar localmente**: `pnpm dev` (acesse http://localhost:3000)
- **Ver erros**: `pnpm check` (verifica erros de TypeScript)
- **Limpar build anterior**: `rm -rf dist` (antes de fazer novo build)

## 📱 Domínio Personalizado (Opcional)

Se quiser usar um domínio personalizado (ex: casamento-elaine-josue.com):

1. Compre um domínio em um registrador (GoDaddy, Namecheap, etc)
2. Configure os DNS para apontar para GitHub Pages
3. Em Settings > Pages, adicione o domínio personalizado

## ❓ Problemas Comuns

**Erro: "fatal: not a git repository"**
```bash
git init
```

**Erro: "fatal: 'origin' does not appear to be a 'git' repository"**
```bash
git remote add origin https://github.com/seu-usuario/site-casamento-elaine-josue.git
```

**Site não aparece após push**
- Aguarde 1-2 minutos
- Limpe o cache do navegador (Ctrl+Shift+Delete)
- Verifique se GitHub Pages está ativado em Settings > Pages

## 📞 Suporte

Consulte o arquivo `README_PERSONALIZACAO.md` para mais detalhes sobre personalização.

---

**Boa sorte! 🎉💕**
