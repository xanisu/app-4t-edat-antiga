# 🏛️ Quiz L'Edat Antiga – Vera

App de repàs interactiva per a la Vera (4t de Primària).

## 🚀 Posar en marxa en local

```bash
cd quiz-app
npm install
npm run dev
```

Obre http://localhost:5173

## 📦 Compilar per publicar

```bash
npm run build
```

Generarà la carpeta `dist/` llesta per pujar.

## 🌐 Publicar a GitHub Pages

### Opció A – Deploy manual (la més senzilla)

1. Compila: `npm run build`
2. Puja la carpeta `dist/` al teu repositori de GitHub
3. A GitHub → Settings → Pages → Source: "Deploy from a branch" → branca `main`, carpeta `/dist`

### Opció B – GitHub Actions (automàtic)

Crea el fitxer `.github/workflows/deploy.yml` amb aquest contingut:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
        working-directory: quiz-app
      - run: npm run build
        working-directory: quiz-app
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: quiz-app/dist
```

Cada cop que facis `push` a `main`, l'app es publicarà automàticament.

## ✏️ Editar les preguntes

Totes les preguntes estan a:
```
quiz-app/public/data/preguntes.json
```

Aquest fitxer **no es compila** → pots editar-lo directament sense haver de tornar a compilar (excepte si fas servir GitHub Pages, on sí que cal un nou build).

### Estructura d'una pregunta tipus test

```json
{
  "id": 1,
  "tipus": "test",
  "pregunta": "Quan va começar l'Edat Antiga?",
  "opcions": ["1000 aC", "3300 aC", "476 dC", "753 aC"],
  "correcta": 1,
  "referencia": "Text dels apunts que explica la resposta correcta."
}
```

- `correcta`: índex de l'opció correcta (0 = primera, 1 = segona...)
- `referencia`: text que es mostra quan la Vera fa clic a "No ho sé"

### Estructura d'una pregunta de completar

```json
{
  "id": 41,
  "tipus": "buit",
  "pregunta": "L'Edat Antiga comença aproximadament al _____ aC.",
  "opcions": ["1000", "476", "3300", "753"],
  "correcta": 2,
  "referencia": "Text explicatiu dels apunts."
}
```

- La paraula `_____` és el buit que s'ha de completar
- `correcta`: índex de l'opció correcta entre les `opcions`
