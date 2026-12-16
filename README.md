# Site da Tecnordeste

Site institucional da Tecnordeste - Laboratório de Solos, Concreto e Asfalto (Fortaleza - CE).

## Como editar

Quase tudo que muda com frequência fica no arquivo **`conteudo.js`**:

- `contatos`: nome, telefone e WhatsApp de cada pessoa (o botão do WhatsApp mostra as opções para escolher)
- `emails`, `horario`, `cnpj`, `instagram`
- `avaliacoes`: as avaliações do Google exibidas no site
- `notaGoogle` e `totalAvaliacoes`
- `projetos`: fotos de obras (hoje com fotos de exemplo do Unsplash; troque pelas reais). Coloque a imagem em `img/projetos/` e adicione uma linha, por exemplo:
  `{ foto: "img/projetos/obra-1.jpg", titulo: "Pavimentação - Av. X", tipo: "Asfalto" }`

Campos vazios (`""`) ficam escondidos no site.

Textos dos serviços, "Quem somos" e perguntas frequentes ficam no `index.html`. Cores e layout ficam no `style.css`.

## Publicação

O site é publicado pelo GitHub Pages a partir da branch `main` (pasta raiz). Depois de salvar uma alteração no GitHub, o site atualiza em cerca de 1 minuto.

Depois de alterar `style.css`, `app.js` ou `conteudo.js`, aumente o número `?v=` nos links do `index.html` para que os visitantes recebam a versão nova sem precisar limpar o cache.
