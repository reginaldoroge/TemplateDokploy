# Fullstack Template (React + Vite + Express)

Template base para subir varios projetos no Dokploy com **deploy unico**:
- **Frontend**: React + Vite + React Router (SPA)
- **Backend**: Express (API em `/api/*`)
- **Producao**: 1 container Node 24. O backend serve o build do frontend e a API fica em `/api`.

## Quickstart (Leigo)

### Rodar local (recomendado)

1. Instalar dependencias (uma vez):
```bash
npm install
cd frontend && npm install
cd ../backend && npm install
cd ..
```

2. Subir frontend + backend:
```bash
npm run dev
```

3. Abrir no navegador:
- Frontend: `http://localhost:5179`
- API (teste): `http://localhost:3000/api/health`

### Criar seu projeto a partir deste template

1. Baixar o codigo:
```bash
git clone git@github.com:reginaldoroge/TemplateDokploy.git
cd <PASTA_DO_PROJETO>
```

2. Trocar nomes basicos:
- `package.json` (campo `"name"`)
- `.env` (APP_NAME)
- `backend/.env` (APP_NAME)
- `frontend/.env` (VITE_APP_NAME)

3. Criar um repositorio novo no GitHub e enviar o codigo:
```bash
rm -rf .git
git init
git add -A
git commit -m "Inicial"
git branch -M main
git remote add origin git@github.com:SEU_USUARIO/SEU_REPO.git
git push -u origin main
```

### Subir no Dokploy (repo privado, 1 container)

1. Crie um app **Docker Compose** no Dokploy
2. Conecte seu repo (privado) e selecione o arquivo `docker-compose.yml` da raiz
3. Configure o **Dominio** na aba de Domains do Dokploy (ex.: `app.seudominio.com`)
4. Configure as **Environment Variables** usando `ENV_EXAMPLE_DOKPLOY_PROD.txt` como base (minimo: `NODE_ENV=production`, `PORT=3000`, `SERVE_FRONTEND=true`)
5. Deploy

Depois do deploy:
- App: `https://SEU_DOMINIO/`
- API: `https://SEU_DOMINIO/api/health`

## Estrutura

- `frontend/`: app React (SPA)
- `backend/`: API Express
- `docker-compose.yml`: producao/Dokploy (nao publica porta no host)
- `docker-compose.dev.yml`: dev com hot reload (publica portas no host)

## Portas

- Backend (dev): `http://localhost:3000`
- Frontend (dev): `http://localhost:5179`
- Producao (deploy unico): `https://SEU_DOMINIO/` e API em `https://SEU_DOMINIO/api/*`

## Variaveis de Ambiente

Arquivos de exemplo:
- `.env.example` (compose)
- `backend/.env.example`
- `frontend/.env.example`
- `ENV_EXAMPLE_DOKPLOY_PROD.txt` (exemplo preenchido para Dokploy)

Importante (Vite):
- Variaveis `VITE_*` sao **build-time** (entram no bundle). Se mudar no Dokploy, precisa **rebuild/redeploy** para refletir no frontend.
- Variaveis do backend (sem `VITE_`) sao **runtime** (lidas pelo Node/Express).

## Dev (sem Docker)

Veja o **Quickstart (Leigo)** acima.

## Dev (com Docker, hot reload)

```bash
npm run dev:docker
```

Parar e remover volumes:
```bash
npm run dev:docker:down
```

Se tiver conflito de porta no host, ajuste no `.env`:
- `BACKEND_HOST_PORT`
- `FRONTEND_HOST_PORT`

## Producao local (simulando Dokploy)

```bash
npm run prod:docker
```

Parar:
```bash
npm run prod:docker:down
```

## Deploy no Dokploy (repo privado)

Veja o **Quickstart (Leigo)** acima.

## Cuidado (para subir varios projetos)

- Em producao (Dokploy), evite `ports:` no `docker-compose.yml` para nao dar conflito de porta no host. Use `expose:` e configure o dominio/porta na UI do Dokploy.
- Nao use `container_name:` no Compose. Deixe o Compose gerar nomes com prefixo do projeto (ex.: `meuapp-frontend-1`). Isso evita conflito entre apps.
- Evite volumes nomeados com nomes fixos se voce nao quer compartilhar dados entre projetos.

## Troubleshooting

### API nao responde (local)

- Teste primeiro: `http://localhost:3000/api/health`
- Se estiver usando Docker, veja se a porta 3000 ja esta ocupada:
  - ajuste `BACKEND_HOST_PORT` no `.env` e rode `npm run dev:docker` de novo

### Site abre, mas API falha no frontend (CORS / proxy)

- Em dev sem Docker, o Vite faz proxy de `/api` para `http://localhost:3000` (veja `frontend/vite.config.js`).
- Se estiver rodando via Docker, o `docker-compose.dev.yml` ja aponta o proxy para `http://backend:3000`.
- Em producao (Dokploy), use `VITE_API_URL=/api` e mantenha a API no mesmo dominio.

### Mudei `VITE_*` no Dokploy e nao mudou no site

Normal: `VITE_*` e build-time.
- Faça rebuild/redeploy para o frontend pegar o novo valor.

### 404 ao atualizar pagina (React Router)

Em producao, o backend faz SPA fallback para `index.html` quando `SERVE_FRONTEND=true`.
- Garanta `NODE_ENV=production` e `SERVE_FRONTEND=true` no Dokploy.
