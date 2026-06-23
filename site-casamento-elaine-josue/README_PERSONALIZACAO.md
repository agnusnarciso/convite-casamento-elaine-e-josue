# 💍 Site de Casamento - Elaine & Josué

Um site elegante e responsivo para celebrar o casamento de Elaine e Josué, com carrossel de fotos, informações do local, mapa interativo e integração com PIX para presentes.

## 🎯 Características

✨ **Design Elegante**: Paleta de cores sofisticada (branco, ouro, rose gold)
📸 **Carrossel de Fotos**: Apresentação automática e navegação manual
🗺️ **Mapa Interativo**: Integração com Google Maps
💝 **PIX para Presentes**: QR Code e chave PIX para receber presentes
📱 **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
⚡ **Rápido**: Otimizado para performance

## 📋 Como Personalizar o Site

### 1️⃣ Fotos do Carrossel

Abra o arquivo `client/src/pages/Home.tsx` e procure pela seção `FOTOS DO CARROSSEL`:

```typescript
const carouselPhotos = [
  {
    id: 1,
    src: 'https://seu-link-da-foto-1.jpg',
    alt: 'Foto do casal 1',
  },
  {
    id: 2,
    src: 'https://seu-link-da-foto-2.jpg',
    alt: 'Foto do casal 2',
  },
  // ... adicione mais fotos conforme necessário
];
```

**Como obter URLs das fotos:**
- Use um serviço de hospedagem de imagens como **Imgur**, **Cloudinary** ou **Google Photos**
- Ou faça upload para um servidor de armazenamento
- Certifique-se de que as URLs sejam públicas e acessíveis

### 2️⃣ Informações do Local

Na mesma página, procure por `INFORMAÇÕES DO LOCAL`:

```typescript
const venueData = {
  venueName: 'Nome do Salão/Local',
  address: 'Rua, número',
  city: 'Cidade',
  zipCode: '00000-000',
  date: '15 de Junho de 2024', // Formato: dia de mês de ano
  time: '18:00', // Formato: HH:MM
  phone: '(11) 98765-4321',
  venueImageUrl: 'https://link-da-foto-do-local.jpg',
  googleMapsUrl: 'https://maps.google.com/?q=seu+endereco',
  latitude: -23.5505,  // Obtenha do Google Maps
  longitude: -46.6333, // Obtenha do Google Maps
};
```

**Como obter coordenadas do Google Maps:**
1. Abra [Google Maps](https://maps.google.com)
2. Procure pelo endereço do seu local
3. Clique com botão direito no local
4. Copie as coordenadas (latitude, longitude)

### 3️⃣ Dados do PIX

Ainda em `Home.tsx`, procure por `DADOS DO PIX`:

```typescript
const pixData = {
  pixKey: 'seu-email@exemplo.com.br', // CPF, email, telefone ou chave aleatória
  pixQRCodeUrl: 'https://link-do-qr-code.png',
};
```

**Como gerar QR Code do PIX:**
1. Acesse [Gerador de QR Code PIX](https://www.bcb.gov.br/estabilidadefinanceira/qrcodepix)
2. Ou use um gerador online como [QR Code Monkey](https://www.qrcode-monkey.com/)
3. Hospede a imagem do QR Code em um serviço de armazenamento
4. Copie a URL pública

### 4️⃣ Nomes e Textos

Para personalizar nomes, datas e mensagens, edite os textos nos seguintes locais em `Home.tsx`:

- **Título principal**: `<h2>Elaine & Josué</h2>`
- **Subtítulo**: `<p>Uma história de amor que merece ser celebrada</p>`
- **Mensagens**: Edite os textos nas seções apropriadas

## 🚀 Como Publicar no GitHub Pages

### Passo 1: Criar um repositório no GitHub

1. Acesse [GitHub](https://github.com) e faça login
2. Clique em **New Repository** (novo repositório)
3. Nome do repositório: `site-casamento-elaine-josue`
4. Descrição: "Site de casamento de Elaine e Josué"
5. Escolha **Public** (público)
6. Clique em **Create repository**

### Passo 2: Preparar o projeto para publicação

1. Abra o terminal na pasta do projeto:
```bash
cd /home/ubuntu/site-casamento-elaine-josue
```

2. Inicialize o Git (se não estiver inicializado):
```bash
git init
git add .
git commit -m "Inicial: Site de casamento"
```

3. Adicione o repositório remoto (substitua `seu-usuario` pelo seu usuário do GitHub):
```bash
git remote add origin https://github.com/seu-usuario/site-casamento-elaine-josue.git
```

4. Renomeie a branch para `main`:
```bash
git branch -M main
```

5. Faça push do código:
```bash
git push -u origin main
```

### Passo 3: Configurar GitHub Pages

1. Vá para as configurações do repositório no GitHub
2. Clique em **Settings** (Configurações)
3. Na barra lateral, clique em **Pages**
4. Em "Source", selecione a branch `main`
5. Selecione a pasta `/root` ou `/` (dependendo da estrutura)
6. Clique em **Save**

### Passo 4: Fazer build do projeto

1. No terminal, execute:
```bash
pnpm build
```

2. Isso criará uma pasta `dist` com o site compilado

3. Faça commit e push dos arquivos de build:
```bash
git add dist
git commit -m "Build: Site compilado"
git push
```

### Passo 5: Acessar o site

Seu site estará disponível em:
```
https://seu-usuario.github.io/site-casamento-elaine-josue
```

## 📱 Estrutura do Projeto

```
site-casamento-elaine-josue/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PhotoCarousel.tsx      # Carrossel de fotos
│   │   │   ├── LocationSection.tsx    # Seção de localização
│   │   │   └── GiftsSection.tsx       # Seção de presentes
│   │   ├── pages/
│   │   │   └── Home.tsx               # Página principal
│   │   └── index.css                  # Estilos globais
│   └── index.html                     # HTML base
├── package.json
└── README.md
```

## 🎨 Personalização de Cores

Se desejar alterar as cores do site, edite o arquivo `client/src/index.css`:

```css
:root {
  --primary: #D4AF37;           /* Ouro */
  --secondary: #B76E79;         /* Rose Gold */
  --background: #FFFFFF;        /* Branco */
  --foreground: #2C2420;        /* Marrom escuro */
  --muted: #E8E5E0;            /* Bege claro */
  --muted-foreground: #8B8680; /* Cinza */
}
```

## 🔧 Tecnologias Utilizadas

- **React 19**: Framework JavaScript
- **TypeScript**: Tipagem estática
- **Tailwind CSS 4**: Utilitários CSS
- **Lucide React**: Ícones
- **Google Maps API**: Mapa interativo
- **Vite**: Build tool

## 📞 Suporte

Se encontrar problemas:

1. Verifique se todas as URLs das imagens estão corretas
2. Certifique-se de que as coordenadas do Google Maps estão no formato correto
3. Teste o site localmente com `pnpm dev` antes de publicar

## 📝 Notas Importantes

- ⚠️ Certifique-se de que todas as imagens estão hospedadas em URLs públicas
- ⚠️ O QR Code do PIX deve ser uma imagem válida e acessível
- ⚠️ As coordenadas do Google Maps devem estar no formato decimal (ex: -23.5505, -46.6333)
- ⚠️ O site é responsivo, mas teste em diferentes dispositivos antes de publicar

## 🎉 Pronto!

Seu site de casamento está pronto! Personalize com suas fotos, informações e dados, e compartilhe com seus convidados.

Que seja um dia especial! 💕

---

**Criado com ❤️ para Elaine & Josué**
