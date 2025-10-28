# Next.js Monorepo (Conventional Commits + CI/CD)

Repo base listo para:
- ✅ Conventional Commits (commitlint + husky)
- ✅ PRs con template y reglas sugeridas
- ✅ Releases automáticos con semantic-release
- ✅ CI/CD a **Sandbox**, **PreRelease** y **Producción**
- ✅ Dockerfile listo para despliegue
- ✅ Next.js 14 (App Router)

> Ajusta los scripts `deploy:*` a tu proveedor (Vercel, AWS, Docker, etc.). Este repo incluye comandos de ejemplo que puedes sustituir.

---

## 🧭 Ramas y flujo

```
feature/*  →  develop  →  main
   ↓           ↓           ↓
 Sandbox     PreRelease   Producción
```

- PRs desde `feature/*` o `fix/*` hacia `develop` (despliega **Sandbox**)
- Merge de `develop` → `main` (despliega **PreRelease**)
- `semantic-release` corre en `main` y publica **Releases (Producción)** si corresponde (según Conventional Commits).

---

## 🚀 Scripts clave

- `npm run deploy:sandbox` → (ajusta a tu proveedor)
- `npm run deploy:prerelease` → staging
- `npm run deploy:production` → prod

---

## 🔐 Secrets y Environments en GitHub

Crea **Environments** en GitHub: `Sandbox`, `PreRelease`, `Production` (Settings → Environments).  
Define secretos por entorno (ejemplos):
- `SANDBOX_TOKEN`
- `PRERELEASE_TOKEN`
- `PRODUCTION_TOKEN`

Los workflows usan esos entornos con `environment:` y pueden requerir aprobaciones.

---

## 🧩 Conventional Commits

Ejemplos: `feat(ui): add navbar`, `fix(api): handle 500`, `chore(ci): update workflow`.

Instala hooks (una sola vez, localmente):
```bash
npm i
npx husky install
```

---

## 🧾 Releases (semantic-release)

`semantic-release` calcula la versión (major/minor/patch) según tus commits y genera:
- Tag `vX.Y.Z`
- Release en GitHub
- Actualiza `CHANGELOG.md`

---

## 🧪 CI básico

El workflow `ci.yml` compila y corre lint/tests en cada PR hacia `develop` o `main`.

---

## 🐳 Docker

Construir y correr localmente:
```bash
docker build -t next-app .
docker run -p 3000:3000 next-app
```

---

## 🔧 Branch protection (sugerido)

- Bloquear push directo a `main` y `develop`
- Requerir 1 aprobación en PR
- Requerir status checks del CI

---

## 📦 Tech

- Next.js 14 (App Router)
- TypeScript
- Jest
- ESLint/Prettier (config mínima)
