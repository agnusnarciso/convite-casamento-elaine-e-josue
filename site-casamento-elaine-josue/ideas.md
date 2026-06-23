# Ideias de Design - Casamento Elaine & Josué

## Três Abordagens Estilísticas

### 1. **Elegância Clássica Moderna**
Uma abordagem sofisticada que combina tipografia serif elegante com minimalismo contemporâneo. Paleta neutra com acentos em ouro/rose gold. Foco em espaçamento generoso e composição simétrica.
**Probabilidade:** 0.08

### 2. **Boho Romântico Contemporâneo**
Estilo descontraído mas refinado, inspirado em casamentos ao ar livre. Cores quentes (terracota, blush, verde musgo), tipografia moderna com toques artesanais, padrões geométricos sutis e ilustrações florais.
**Probabilidade:** 0.07

### 3. **Minimalismo Luxuoso**
Design ultra-limpo com tipografia sans-serif moderna, muito whitespace, linhas finas e elegantes. Paleta monocromática com um único acento de cor vibrante (como blush ou azul profundo).
**Probabilidade:** 0.05

---

## Abordagem Escolhida: **Elegância Clássica Moderna**

### Design Movement
Inspirado em **Art Deco Contemporâneo** com influências de **Modernismo Português** — elegância atemporal com toques geométricos subtis e sofisticação minimalista.

### Core Principles
1. **Hierarquia tipográfica clara**: Serif elegante para títulos, sans-serif legível para corpo
2. **Espaçamento generoso**: Whitespace como elemento de design, não como vazio
3. **Austeridade refinada**: Menos é mais — cada elemento tem propósito
4. **Movimento sutil**: Transições suaves que não distraem, apenas refinam

### Color Philosophy
- **Primária**: Branco puro (`#FFFFFF`) com tons off-white (`#F9F7F4`) para profundidade
- **Acentos**: Ouro elegante (`#D4AF37`) para momentos especiais e CTAs
- **Secundária**: Cinza cálido (`#8B8680`) para textos e divisores
- **Destaque**: Rose gold suave (`#B76E79`) para elementos românticos
- **Intenção emocional**: Sofisticação, confiança, romance discreto

### Layout Paradigm
- Hero section assimétrico com foto grande do casal em um lado, informações em outro
- Seções em blocos verticais com alternância de alinhamento (esquerda/direita)
- Carrossel de fotos com navegação minimalista
- Rodapé com informações de contato e links de PIX

### Signature Elements
1. **Linhas divisoras em ouro**: Separadores geométricos entre seções
2. **Tipografia serif em títulos**: Fonte elegante para "Elaine & Josué"
3. **Cards com sombra suave**: Elementos flutuantes com profundidade discreta

### Interaction Philosophy
- Hover effects sutis (mudança de cor, leve elevação)
- Cliques confirmam com feedback visual (mudança de cor do botão)
- Carrossel responde a gestos e cliques com transição suave
- Links do PIX destacam-se com animação ao passar

### Animation
- Fade-in ao carregar seções (300ms ease-out)
- Slide suave do carrossel (400ms cubic-bezier)
- Hover em botões: scale(1.05) com transição 200ms
- Transição entre fotos: crossfade 500ms

### Typography System
- **Display**: `Playfair Display` (serif elegante, pesos 700/800) para títulos principais
- **Heading**: `Playfair Display` 600 para subtítulos
- **Body**: `Lato` (sans-serif, peso 400/500) para textos
- **Accent**: `Playfair Display` 500 para destaques
- **Hierarchy**: H1 (48px), H2 (36px), H3 (24px), Body (16px)

### Brand Essence
**Posicionamento:** Um site elegante e acessível que celebra o amor de Elaine e Josué com sofisticação e calor humano.
**Personalidade:** Sofisticado, Acolhedor, Romântico

### Brand Voice
- Títulos: Poéticos mas diretos ("Elaine & Josué — Uma História de Amor")
- CTAs: Convidativos e claros ("Veja Nossa Localização", "Nos Presenteie")
- Microcopy: Pessoal e autêntico ("Queremos você lá conosco")

### Wordmark & Logo
Um símbolo elegante: duas iniciais "E & J" entrelaçadas em ouro, com uma linha fina em forma de coração entre elas, em fundo transparente.

### Signature Brand Color
**Ouro Elegante** (`#D4AF37`) — cor que aparece em linhas divisoras, botões principais e detalhes especiais.

---

## Próximos Passos
1. Gerar imagens do casal e do local
2. Implementar layout em React + Tailwind
3. Integrar carrossel de fotos
4. Adicionar mapa interativo
5. Implementar seção de presentes com PIX
