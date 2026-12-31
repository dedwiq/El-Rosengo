# El Rosengo — a lenda rosa de Matagalé

Site estático em homenagem a **El Rosengo**, criatura rosa do universo da Confraria do Clubex: boné dimensional, coração aventureiro e um grito que responde tudo — **¡EL ROSENGO!**

> Criado por **Gustavo Mauricio (Dedwiq)** · https://github.com/dedwiq

## O que tem no site

- **Quem é** — apresentação, ficha de campo e o famoso grito.
- **Aparência** — corpo rosa, boné (com as variações artísticas) e silhueta inconfundível; inclui os modelos atuais de El Rosengo no jogo do Passarex (Registro 1367), atualizados nesta versão, com e sem o boné, e a versão antiga (como aparecia no jogo) logo abaixo para comparação. O modelo novo também é o sprite que aparece no herói do site.
- **Matagalé** — moradia, Acerolitos e o que ninguém sabe sobre a origem.
- **Personalidade** — enigmático, aventureiro, espirituoso, companheiro e fã do Serjão dos Espetos.
- **O boné dimensional** — o artefato que abre uma dimensão alternativa (com botão interativo).
- **A Jornada do Boné Perdido** — a história *El Rosengo & o Acerolito Falho* em quatro passos.
- **Rádio do Rosengo** — jukebox com as três músicas oficiais do Suno: ligar/desligar, trocar de faixa, anterior/próxima e dock fixo; o player é o embed oficial do Suno (sem hospedar arquivos de áudio).
- **Relações** — Acerolito Falho/Regenerado, RataBrumga, Serjão dos Espetos, Confraria do Clubex e Acerolitos.
- **Mistérios** — as perguntas que seguem sem resposta.
- **Galeria** — ilustrações e registros visuais com lightbox, incluindo o modelo atualizado de El Rosengo no jogo do Passarex (com e sem o boné).

## Estrutura

```
index.html        página única
css/style.css     estilos (tema rosa/dourado, responsivo)
js/main.js        menu, revelação ao rolar, grito com som, boné dimensional, mistérios, galeria e rádio Suno
assets/           imagens otimizadas (inclui as capas das 3 faixas), favicon e imagem de compartilhamento
```

Sem build, sem dependências: é só abrir `index.html` ou publicar em qualquer hospedagem estática (GitHub Pages, Netlify, etc.).

## Publicação

O site é publicado automaticamente pelo **GitHub Pages** a partir da branch `main`:

https://dedwiq.github.io/El-Rosengo/

## Rádio do Rosengo

As três faixas são criações de Gustavo Mauricio (Dedwiq) no Suno e tocam pelo **embed oficial** (`https://suno.com/embed/<id>`). Nenhum arquivo de áudio é hospedado neste repositório — o som só é carregado quando o visitante liga o rádio, e os controles de play/pause e progresso ficam no player do Suno.

1. [Quem é El Rosengo Gajo?](https://suno.com/song/e00d406b-9e05-4157-8241-e204c54daac3) — ranchera folk mexicana (4:35)
2. [EL ROSENGO — O Peso de Existir](https://suno.com/song/991d8d9d-8a63-492d-99e0-96586a1b422f) — balada pop clássica (5:13)
3. [El Rosengo e Acerolito e o Boné Perdido](https://suno.com/song/4963417d-1804-42e5-ae24-cb1918743405) — mariachi cinematográfico (7:06)

## Créditos

- Criação de El Rosengo e da lore: **Gustavo Mauricio (Dedwiq)** — universo da Confraria do Clubex.
- Site, textos e montagem: **Gustavo Mauricio (Dedwiq)**.
- Arquivo de fã, sem fins comerciais.

## Direitos autorais

**© 2026 Gustavo Mauricio (Dedwiq). Todos os direitos reservados.** El Rosengo e sua lore original são criações de Gustavo Mauricio (Dedwiq). O site e os materiais originais produzidos por Gustavo para este projeto também são protegidos por direitos autorais. Este repositório não concede licença para copiar, modificar, republicar, redistribuir ou comercializar El Rosengo, sua identidade, sua lore ou os materiais originais do projeto sem autorização prévia e expressa do titular.

Bibliotecas, fontes, serviços, músicas incorporadas de plataformas externas e outros materiais de terceiros permanecem sujeitos aos direitos e às licenças de seus respectivos titulares. Os créditos e avisos específicos desses materiais devem ser respeitados.


## SEO e indexação

O site disponibiliza um `robots.txt` que permite o rastreamento público e aponta para o `sitemap.xml`. O sitemap lista a página canônica e imagens principais de El Rosengo para facilitar a descoberta pelos mecanismos de busca. Os metadados, títulos e dados estruturados do HTML descrevem o personagem, o site e seu criador.

A presença nos resultados de pesquisa depende do rastreamento, da indexação e dos sistemas de classificação de cada mecanismo de busca; esses arquivos não garantem uma posição específica.
