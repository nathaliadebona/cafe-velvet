# ☕ Café Velvet

Site fictício de uma cafeteria sofisticada em Florianópolis. Desenvolvido do zero em **HTML e CSS puro**, sem frameworks ou bibliotecas de front-end.

> Projeto pessoal de estudo, construído como prática de fundamentos de front-end: estruturação semântica, estilização com flexbox e CSS Grid, tabelas, formulários e responsividade com media queries.

<img width="1348" height="596" alt="image" src="https://github.com/user-attachments/assets/dbeedb18-d731-4a90-96b7-586a06461d97" />
<img width="1350" height="593" alt="image" src="https://github.com/user-attachments/assets/9cd92125-ce18-4498-a9fe-1c61d0dcf14e" />

---

## 🔗 Demo

https://nathaliadebona.github.io/cafe-velvet/
`[link do site publicado]`

---

## 📋 Sobre o projeto

Café Velvet é uma cafeteria aconchegante e sofisticada localizada em Florianópolis. O site apresenta a história da fundadora Marina Oliveira, os diferenciais da marca, o cardápio completo, uma galeria de fotos e uma página de contato com formulário — simulando um site institucional real.

O site é composto por 5 páginas com navegação entre elas, layout responsivo e identidade visual consistente baseada em tons quentes e tipografia elegante.

---

## ✨ Funcionalidades

- 📄 **5 páginas completas** — Home, Sobre, Cardápio, Galeria e Contato
- 📌 **Header fixo** — menu sempre visível durante a navegação
- 🗂️ **Cardápio em tabelas** — três categorias com zebra striping para facilitar a leitura
- 🖼️ **Galeria em grid** — 9 fotos organizadas em grade com `CSS Grid`
- 📬 **Formulário de contato** — com validação nativa HTML5 (`required`, `type="email"`)
- 📱 **Design responsivo** — adaptado para desktop, tablet e celular com dois breakpoints

---

## 🛠️ Tecnologias

- **HTML5** — marcação semântica
- **CSS3** — Flexbox, CSS Grid, media queries, transições, `object-fit`
- **Google Fonts** — tipografia (Playfair Display, Lato)

---

## 📁 Estrutura do projeto

```
cafe-velvet/
├── home.html         # Página inicial
├── sobre.html        # História e valores da marca
├── cardapio.html     # Cardápio em tabelas por categoria
├── galeria.html      # Grade de fotos do espaço e produtos
├── contato.html      # Informações e formulário de contato
├── estilos.css       # Estilos de todo o site
└── imagens/          # Fotos do ambiente, produtos e fundadora
```

---

## 🎨 Paleta de cores e tipografia

| Uso | Cor |
|---|---|
| Principal (marrom escuro) | `#3B1F0E` |
| Secundária (caramelo) | `#C8864E` |
| Fundo (creme) | `#FAF3EB` |
| Texto | `#2C1A0E` |
| Destaque (bege dourado) | `#E8C99A` |

**Tipografia:** [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) (títulos), [Lato](https://fonts.google.com/specimen/Lato) (corpo e UI)

---

## 🧠 Aprendizados

Este projeto foi construído em etapas, como prática progressiva de front-end:

- **Estrutura semântica** — uso correto de `header`, `nav`, `main`, `section`, `figure`, `footer`
- **Tabelas** — `thead`, `tbody`, `th` com `scope`, zebra striping com `nth-child(even)`
- **Formulários** — `label`, `input`, `textarea`, validação nativa com `required` e `type="email"`
- **Flexbox** — layouts de header, cards, seções lado a lado e footer
- **CSS Grid** — galeria de imagens em grade responsiva com `grid-template-columns`
- **`object-fit` e `object-position`** — controle de proporção e recorte de imagens
- **Media queries** — responsividade com breakpoints em 768px e 480px
- **Reutilização de classes** — mesma classe aplicada em múltiplas páginas para consistência visual

---

## 🚀 Como rodar o projeto

Não há dependências ou build — é só HTML e CSS puro.

```bash
# Clone o repositório
git clone https://github.com/nathaliadebona/cafe-velvet.git

# Entre na pasta
cd cafe-velvet

# Abra o home.html no navegador
```

Ou, se preferir, use a extensão **Live Server** do VS Code para rodar com recarregamento automático.

---

## 👩‍💻 Autoria

Desenvolvido por **Nathália de Bona** como projeto de estudo em front-end.

Github https://github.com/nathaliadebona
Portfólio https://nathaliadebona.github.io/portfolio/

---

## 📄 Licença

Este é um projeto de estudo, livre para consulta e aprendizado.
