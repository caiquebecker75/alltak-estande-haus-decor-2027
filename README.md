# Alltak × 75 LAB · Estande Haus Decor 2027

Apresentação em HTML do estande da Alltak (Revest Fácil e Alltak Decor) na Haus Decor 2027, no motor de decks da 75 LAB.
Estande 12 × 7 m. Parte da versão aprovada pelo cliente, com o layout ajustado ao croqui.

- Abrir: `index.html` (setas para navegar, **M** para o sumário, **N** para o roteiro de fala).
- PDF: `alltak-estande-haus-decor-2027.pdf`. A página 1 é a capa com o link e o QR para a versão em HTML.
- Link previsto: https://projetos.75lab.com.br/alltak-estande-haus-decor-2027/

## Editar

As 35 telas ficam em `src/` (`s01-capa.html` … `s28-fim.html`; telas novas entram com letra, como `s11b-video.html`, para não renumerar arquivos). A sequência é: capa e manifesto; a feira (feira, edições, números, público, tendências); a ideia (nossa história, o desafio, o croqui, a equação, o vídeo do estande, os materiais); a planta e mais vistas; a experiência; luz e energia; e o depois (tudo volta, um estande com quatro vidas, loja, showroom, estande menor, workshop, o que validar, o cronograma). O CSS está em `base.css`, `layout.css`, `alltak.css` e `celular.css`; o JS em `deck.js` e `alltak.js`.
Depois de editar, rode:

```
python3 fonte/build.py
```

O build gera `index.html`, `assets/deck.css` e `assets/deck.js`, e confere travessão, texto provisório e imagens faltando.

## Conferir

- `node fonte/sobreposicao.mjs`: procura texto sobre texto, com a página aberta.
- `node fonte/celular.mjs`: confere a versão para celular.
- `node fonte/fotos.mjs <pasta> [?pdf=1]`: tira uma foto de cada tela.

## Gerar o PDF

```
PAGINA=index.html LINK=https://projetos.75lab.com.br/alltak-estande-haus-decor-2027/ TITULO="Alltak x 75 LAB · Estande Haus Decor 2027" node fonte/gerar-pdf.mjs "file://$PWD/" "$PWD/alltak-estande-haus-decor-2027.pdf"
```

Os renders estão em WebP em `assets/render`, as amostras de material em `assets/mat`, os cenários de reuso em `assets/cenarios` e o vídeo em `assets/video`.

Scripts do Blender (em `alltak-stand-novo/blender`):
- `render_moodboard.py`: o moodboard em flat-lay.
- `render_cenarios.py`: os itens do estande remontados em loja, showroom, estande 4 × 3 m e workshop.
- `render_video.py` e `encode_video.py`: o vídeo da frente do estande, em quadros transparentes, juntados sobre o fundo papel.
- `para_webp.py`: converte PNG em WebP.
