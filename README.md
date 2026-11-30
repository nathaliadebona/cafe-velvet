# ☕ Café Velvet

Site institucional de uma cafeteria fictícia, com visual aconchegante e artesanal. O projeto nasceu como um exercício simples de HTML e CSS e foi **totalmente redesenhado** para registrar minha evolução como desenvolvedora front-end.

🔗 **Demo:** [nathaliadebona.github.io/cafe-velvet](https://nathaliadebona.github.io/cafe-velvet/)

---

## Antes e depois

Refiz as 5 páginas do zero: nova identidade visual, abordagem mobile-first, imagens otimizadas e acessibilidade revisada.

### Home
![Comparação da Home no desktop](docs/comparacao-home.webp)

### Home no celular
![Comparação da Home no celular](docs/comparacao-home-mobile.webp)

### Sobre
![Comparação da página Sobre](docs/comparacao-sobre.webp)

### Cardápio
![Comparação da página Cardápio](docs/comparacao-cardapio.webp)

### Galeria
![Comparação da página Galeria](docs/comparacao-galeria.webp)

### Contato
![Comparação da página Contato](docs/comparacao-contato.webp)

### Resultados no Lighthouse (mobile, site publicado)

Notas de Desempenho / Acessibilidade / Boas práticas / SEO:

- **Home:** 99 / 86 / 96 / 91 → 92 / 100 / 100 / 100
- **Sobre:** 70 / 93 / 96 / 91 → 97 / 100 / 100 / 100
- **Cardápio:** 99 / 85 / 96 / 90 → 92 / 100 / 100 / 100
- **Galeria:** 69 / 93 / 96 / 91 → 88 / 100 / 100 / 100
- **Contato:** 89 / 87 / 96 / 90 → 99 / 100 / 100 / 100

Destaques:

- Acessibilidade, Boas práticas e SEO em **100 nas 5 páginas**
- Peso das imagens: de **37,6 MB para cerca de 0,5 MB**
- LCP da Galeria: de **58 s para 3,1 s**
- LCP da Sobre: de **8,9 s para 2,4 s**
- CLS do Contato: de **0,031 para 0,006**

> **Nota honesta:** a nota de desempenho da Home e do Cardápio caiu de 99 para 92. A versão antiga quase não tinha fotos, então era leve por falta de conteúdo. A nova tem imagens de verdade e, mesmo assim, segue na faixa verde.

---

## Sobre o projeto

A Café Velvet é uma cafeteria fictícia em Florianópolis. O site apresenta a história da casa, o cardápio, a galeria de fotos e as formas de contato, com um estilo **aconchegante e artesanal**: tons de caramelo e creme, títulos em serifa e detalhes que lembram um caderno de receitas.

## Funcionalidades

- 5 páginas: Home, Sobre, Cardápio, Galeria e Contato
- Layout **mobile-first**, adaptado para telas maiores
- Menu em botão no celular, com atualização de `aria-expanded` e `aria-label`
- Hero com imagem em arco, imagem circular e selo de "torra semanal"
- Cardápio em lista com pontilhado entre o item e o preço
- Galeria em mural com colunas CSS, com legendas sobre as fotos
- Ícones SVG de linha
- Formulário de contato estilizado
- Favicon em SVG
- Imagens em WebP, redimensionadas e com `width`/`height` definidos
- Meta descriptions e SEO básico em todas as páginas

## Tecnologias

- HTML5 semântico
- CSS3: variáveis (`:root`), flexbox, `columns`, `calc()`, unidades `rem`
- JavaScript puro, só para o menu mobile
- Google Fonts: Playfair Display, Lato e Caveat

## Estrutura

```
cafe-velvet/
├── index.html
├── sobre.html
├── cardapio.html
├── galeria.html
├── contato.html
├── css/
│   └── estilos.css
├── js/
│   └── menu.js
├── imagens/        (fotos em WebP + favicon.svg)
└── docs/           (imagens do antes e depois)
```

## Paleta de cores

- Fundo: `#FBF4EA`
- Fundo alternativo: `#F4E8D6`
- Detalhes: `#EBD7B9`
- Destaques: `#C8864E`
- Links e preços: `#964627`
- Títulos: `#3B1F0E`
- Texto: `#2C1A0E`
- Texto suave: `#6B4A36`
- Bordas: `#D9BE98`

## O que aprendi no redesign

- **Mobile-first:** começar pelo celular e só depois ajustar para telas maiores com `@media`
- **`rem` e variáveis CSS:** tamanhos e cores centralizados, fáceis de manter
- **Posicionamento:** `position: absolute` dentro de containers `relative` para sobrepor imagens e o selo
- **Especificidade:** entender por que uma regra "não pega" e como resolver sem `!important`
- **Layout:** flexbox, `columns` com `break-inside: avoid` e `object-fit` nas imagens
- **Acessibilidade:** `aria-expanded`, `aria-current`, SVGs decorativos com `aria-hidden` e cálculo de contraste de cores
- **Performance:** converter para WebP, redimensionar, usar `loading="lazy"` e definir `width`/`height` para evitar saltos de layout
- **SEO:** `<meta name="description">` em cada página
- **Medição:** usar o Lighthouse para comparar o antes e o depois com números

## Como rodar

```bash
git clone https://github.com/nathaliadebona/cafe-velvet.git
```

Depois, abra o `index.html` no navegador (ou use a extensão Live Server do VS Code).

## Autoria

Feito por **Nathália de Bona**.

- GitHub: [github.com/nathaliadebona](https://github.com/nathaliadebona)
- Portfólio: [nathaliadebona.github.io/portfolio](https://nathaliadebona.github.io/portfolio/)

## Licença

Projeto de estudo, sem fins comerciais. As fotos são apenas ilustrativas.
