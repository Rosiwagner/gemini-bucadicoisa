# Gemini BucaDiCoisa

Site da Gemini BucaDiCoisa: serviços (informática, obras, nutrição, pedagógico, creche, crochê), cursos e loja.
Feito em HTML, CSS e JavaScript puro, sem framework.

## Como abrir no seu computador

1. Clone o repositório no VS Code (Ctrl+Shift+P, "Git: Clone") ou baixe o ZIP pelo GitHub.
2. Instale a extensão **Live Server** no VS Code.
3. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.

## Estrutura

```
index.html        Página inicial (busca, categorias, cursos, loja, depoimentos)
servicos.html     Página de serviços com filtro por categoria
css/style.css     Cores, fontes e layout (as cores ficam no topo, em :root)
js/main.js        Número do WhatsApp, lista de serviços da busca, menu e filtros
assets/img/       Logo e imagens
```

## Onde mudar as coisas mais comuns

- **Número do WhatsApp:** `js/main.js`, constante `WHATSAPP`.
- **Cores:** `css/style.css`, bloco `:root` no topo.
- **Serviços na busca:** `js/main.js`, lista `SERVICOS`.
- **Textos:** direto nos arquivos `.html`.

## Próximos passos

- Páginas de Aulas, Loja, Portfólio, Quem somos e Contato
- Catálogo da loja em arquivo de dados, pagamento por Pix e cartão
- Painel de edição para a equipe
- Domínio e hospedagem
