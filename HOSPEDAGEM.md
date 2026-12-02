# Como publicar a landing do Colégio Motivo

O site é estático (HTML, CSS, JS e imagens). Não precisa de servidor, banco de dados nem PHP.

## Arquivo pronto
`colegio-motivo-lp-site.zip` é o conteúdo da pasta `dist/`, com 38 arquivos e cerca de 4,5 MB. Descompacte e envie **o conteúdo** (o `index.html` e as pastas `assets/` e `static/`) para o destino.

Os caminhos são relativos, então funciona:
- na raiz de um domínio ou subdomínio (ex.: `matriculas.colegiomotivo.com.br/`);
- numa subpasta (ex.: `colegiomotivo.com.br/inscricoes2027-lp/`).

## Onde hospedar
- **Hospedagem atual do site (WordPress/cPanel):** crie uma subpasta em `public_html` e envie os arquivos por FTP ou pelo Gerenciador de Arquivos.
- **Netlify:** use o Netlify Drop e arraste a pasta descompactada.
- **Vercel ou Cloudflare Pages:** conecte o repositório. O comando de build é `npm run build` e a pasta de saída é `dist`.

## Gerar de novo depois de editar
```
npm install
npm run build   # gera dist/ e remove imagens não usadas
npm test        # 15 testes
```
Textos e links ficam em `public/dados/colegio.json` e nos arquivos de `src/sections/`.

## Antes de publicar
- Confirmar com a escola a autorização de uso de fotos e marca (direitos do Grupo Salta).
- Validar os trechos marcados com `TODO(revisar)` (resultados e proposta).
- Testar os 5 links do Atlas e conferir as datas do edital.
- Se houver WhatsApp, trocar o telefone do botão flutuante (`src/components/FloatingPhone.tsx`).
