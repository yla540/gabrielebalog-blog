# gabrielebalog.com - Blog Professionale

Blog Next.js moderno per Gabriele Balog, esperto in educazione digitale e contrasto al brain rot.

## 🚀 Quick Start

```bash
# Installa dipendenze
npm install

# Avvia sviluppo 
npm run dev

# Build produzione
npm run build
```

## 📁 Struttura Progetto

```
├── src/
│   ├── app/              # Next.js App Router
│   ├── components/       # Componenti React
│   └── lib/             # Utilities e logica business
├── content/             # Contenuti Markdown
│   ├── osservatorio/    # Sezione "L'Osservatorio"
│   ├── metodologie/     # Framework e protocolli
│   ├── applicazioni/    # Casi studio 
│   ├── toolkit/         # Strumenti pratici
│   └── movimento/       # Community e collaborazioni
├── scripts/             # Script di migrazione e build
└── docs/               # Documentazione progetto
```

## 🔄 Migrazione da WordPress

### 1. Export WordPress
```bash
# Nel tuo WordPress admin:
# Tools > Export > All Content > Download Export File
```

### 2. Conversione Automatica
```bash
# Converti export WordPress in Markdown
npm run migrate:wp export.xml
```

### 3. Revisione Contenuti
- Contenuti convertiti in `migrated-content/`
- Mapping URL generato per redirect
- Review manuale consigliata per ottimizzazione

## 🌐 Deployment

### Staging
```bash
npm run deploy:staging
```

### Produzione
```bash
npm run deploy:production
```

## 📝 Gestione Contenuti

### Nuovo Articolo
1. Crea file `.md` nella sezione appropriata
2. Usa template frontmatter:

```yaml
---
title: "Titolo Articolo"
description: "Meta description SEO"
date: "2025-01-15"
category: "osservatorio" 
tags: ["brain-rot", "educazione"]
featured: true
draft: false
---
```

### Sezioni Blog
- **osservatorio**: Analisi e osservazioni cliniche
- **metodologie**: Framework e protocolli educativi
- **applicazioni**: Casi studio e implementazioni
- **toolkit**: Risorse pratiche scaricabili
- **movimento**: Community e collaborazioni

## 🎨 Design System

### Colori Principali
- Primary: `#0ea5e9` (Sky Blue)
- Gray Scale: 50-900
- Accademico ma accessibile

### Typography
- **Titoli**: Merriweather (serif)
- **Corpo**: Inter (sans-serif)
- **Leggibilità**: Ottimizzata per testi lunghi

## ⚡ Performance

- **Core Web Vitals**: Ottimizzato
- **Lighthouse Score**: >90
- **Image Optimization**: Next.js automatico
- **Static Generation**: Pre-rendering di tutto

## 🔒 SEO

- **Metadata**: Dinamici per ogni pagina
- **Open Graph**: Social sharing ottimizzato  
- **Schema.org**: Article markup
- **Sitemap**: Generazione automatica
- **Redirects**: Migrazione WordPress preservata

## 🛠 Tools Inclusi

### WordPress Migrator
- Conversione automatica post → Markdown
- Preservazione URL per SEO
- Mapping categorie intelligente
- Pulizia HTML → Markdown

### Kit Diagnostico
- Strumenti per identificare brain rot
- Checklist comportamentali
- Protocolli di osservazione
- Risorse per educatori

## 📊 Analytics

Setup consigliato:
- Google Analytics 4
- Search Console
- Core Web Vitals monitoring

## 🚨 Note Importanti

### Pre-Launch Checklist
- [ ] Backup completo WordPress esistente
- [ ] Test migrazione su staging
- [ ] Verifica redirect URL
- [ ] Test responsive design
- [ ] Controllo velocità PageSpeed

### Post-Launch
- [ ] Monitoraggio 404 errors
- [ ] Verificare indicizzazione Google
- [ ] Test social sharing
- [ ] Analytics setup

## 📞 Supporto

Per assistenza tecnica o personalizzazioni:
- Email: tech@gabrielebalog.com
- Documentazione completa: `/docs/`

---

**🎯 Obiettivo**: Posizionare Gabriele Balog come autorità leader nel campo dell'educazione digitale e contrasto al brain rot attraverso un blog tecnicamente superiore e contenuti di valore scientifico.