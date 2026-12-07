# Repo y deploy — una sola rama

El repo tenía dos ramas (`main` y `master`) que **publicaban a la misma página**:
GitHub Pages se queda con el último deploy, así que un push a una rama podía
quedar pisado por el deploy de la otra (eso explicaba el "no me toma el cambio").

## Estado actual

- **Rama única: `master`** (además es la rama por defecto del repo).
- `main` ya no existe: se borró del remoto y en local.
- `.github/workflows/deploy.yml` publica **solo** con pushes a `master`:

```yaml
on:
  push:
    branches: [ master ]
```

## Flujo de trabajo

```bash
git checkout master
git pull            # por si se editó desde GitHub (README, docs)
# ... cambios ...
git add -A
git commit -m "mensaje"
git push            # dispara el deploy automático
```

- El sitio se publica solo, en ~50 s: Actions → *Deploy to GitHub Pages*.
- Si algo no aparece, mirar la pestaña **Actions** del repo: el run tiene que
  estar en verde. Un push sin run = no se disparó (rama equivocada).
- Para volver atrás un cambio: `git revert <sha>` y push.
