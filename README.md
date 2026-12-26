# carrossel-instagram-fala-meu-ilustre

Carrossel "Futuro do trabalho" (7 slides, 1080x1350) para o Instagram @falameuilustre.

## Gerar os slides

Precisa de Node.js e do Playwright com Chromium (`npm install playwright && npx playwright install chromium`). Na pasta do projeto:

    node render.js

Isso cria `slide-1.jpg` a `slide-7.jpg` e `previa.png`, com todos juntos. Esses arquivos não ficam no Git.

## Arquivos

- `render.js`: textos e layout dos slides
- `fotos/`: uma foto por slide, do Pexels
- `creditos.json`: crédito e enquadramento de cada foto
- `legenda.txt`: legenda do post
- `logo.png`: logo do Fala Meu Ilustre
- `mont.ttf` (Montserrat) e `archivo.ttf` (Archivo Black): fontes sob a [SIL Open Font License 1.1](https://openfontlicense.org)
