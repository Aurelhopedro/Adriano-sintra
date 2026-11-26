# Adriano Sintra 💛

Um presente interativo especial — memórias, música e amor.

## 🚀 Instalar como Extensão no Chrome

### Passo 1 — Fazer o build

```bash
npm install
npm run build
```

Isso vai gerar uma pasta `dist/` com todos os ficheiros necessários.

### Passo 2 — Carregar no Chrome

1. Abre o Chrome e vai para **`chrome://extensions`**
2. Ativa o **"Modo de programador"** (canto superior direito)
3. Clica em **"Carregar sem compactação"** (ou *Load unpacked*)
4. Seleciona a pasta **`dist/`** gerada pelo build

### Passo 3 — Usar

- A extensão aparece na barra do Chrome (ícone 🌟)
- Clica no ícone para abrir o presente

---

## 🛠️ Desenvolvimento local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` no navegador.

## 📦 Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS v3 + shadcn/ui
- GSAP (animações)
- Supabase
