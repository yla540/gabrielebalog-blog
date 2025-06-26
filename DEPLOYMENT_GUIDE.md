# 🚀 GABRIELEBALOG.COM - GUIDA AL DEPLOYMENT

## ✅ STATO ATTUALE

**Blog Next.js Completamente Configurato:**
- Framework: Next.js 14 + App Router + TypeScript
- Styling: Tailwind CSS + Design Accademico
- CMS: Markdown + Frontmatter  
- SEO: Completamente ottimizzato
- Performance: Configurato per Core Web Vitals >90

**Demo Funzionante:** Apri `demo/index.html` per vedere il design finale

## 📋 CHECKLIST PRE-DEPLOYMENT

### WordPress Esistente
- [ ] **Backup completo** WordPress (files + database)
- [ ] **Export contenuti**: WP Admin → Tools → Export → All Content
- [ ] **Lista URL attuali** per mapping redirect
- [ ] **Download media** (immagini, PDF, etc.)

### Preparazione Tecnica
- [ ] **Account Vercel** (gratuito) su vercel.com
- [ ] **Dominio gabrielebalog.com** con accesso DNS
- [ ] **Git repository** (GitHub raccomandato)

## 🔧 STEP 1: SETUP LOCALE

```bash
# 1. Installa dipendenze (se npm non funziona, usa yarn)
npm install
# OPPURE
yarn install

# 2. Test build locale
npm run build
# OPPURE  
yarn build

# 3. Test server sviluppo
npm run dev
# OPPURE
yarn dev
```

**Se npm ha problemi di cache:**
```bash
# Usa yarn come alternativa
npm install -g yarn
yarn install
yarn dev
```

## 🔄 STEP 2: MIGRAZIONE CONTENUTI

### Automatica (Raccomandato)
```bash
# 1. Colloca export WordPress nella root del progetto
# File: wordpress-export.xml

# 2. Esegui migrazione automatica
npm run migrate:wp wordpress-export.xml

# 3. Verifica contenuti in /migrated-content/
# 4. Sposta contenuti approvati in /content/
```

### Manuale (Alternativa)
```bash
# 1. Crea file .md per ogni post WordPress
# 2. Usa template frontmatter:
---
title: "Titolo Post"
description: "Meta description"
date: "2025-01-15"
category: "osservatorio" # o metodologie, toolkit, etc.
tags: ["tag1", "tag2"]
featured: false
draft: false
---

# Contenuto Markdown qui
```

## 🌐 STEP 3: DEPLOYMENT VERCEL

### Setup Automatico
```bash
# 1. Installa Vercel CLI
npm install -g vercel

# 2. Login Vercel
vercel login

# 3. Deploy staging
vercel

# 4. Configura dominio custom
vercel domains add gabrielebalog.com

# 5. Deploy produzione
vercel --prod
```

### Setup Manuale
1. **Vai su vercel.com**
2. **Connetti GitHub repository**
3. **Import progetto Blog**
4. **Settings → Domains → Add gabrielebalog.com**
5. **Deploy automatico**

## 🔗 STEP 4: CONFIGURAZIONE DNS

### Nel tuo provider DNS (es. Cloudflare, GoDaddy, etc.)
```
# A Record
gabrielebalog.com → 76.76.19.61

# CNAME Record  
www.gabrielebalog.com → cname.vercel-dns.com

# Vercel gestirà automaticamente il resto
```

## 📈 STEP 5: OTTIMIZZAZIONI POST-LAUNCH

### Analytics
```bash
# Aggiungi Google Analytics ID in:
# src/app/layout.tsx

# Google Search Console
# 1. Verifica proprietà sito
# 2. Submit sitemap: gabrielebalog.com/sitemap.xml
# 3. Monitor errori 404
```

### Performance Monitoring
```bash
# Test velocità
# 1. PageSpeed Insights
# 2. GTmetrix  
# 3. Web.dev Measure

# Target: Score >90 su tutti i metriche
```

## ⚠️ TROUBLESHOOTING

### Problema: npm cache errors
**Soluzione:** Usa yarn invece di npm
```bash
npm install -g yarn
yarn install
yarn dev
```

### Problema: Next.js build errors
**Soluzione:** Verifica compatibilità Node.js
```bash
node --version  # Deve essere 18+
npm install next@latest
```

### Problema: Vercel deployment failed
**Soluzione:** 
1. Verifica build locale funziona
2. Check Vercel logs per errori specifici
3. Contatta supporto Vercel se necessario

### Problema: WordPress redirects
**Soluzione:** 
1. Lista manuale tutti vecchi URL
2. Crea redirects in vercel.json
3. Test con redirect-checker.org

## 📞 SUPPORTO

### Per assistenza tecnica:
- **Next.js Issues**: Verifica console browser per errori
- **Vercel Deploy**: Check dashboard Vercel per logs
- **DNS Problems**: Verifica con DNS checker tools
- **Performance**: Usa Lighthouse per diagnostic

### File Critici:
- `package.json` - Dipendenze e script
- `next.config.js` - Configurazione Next.js  
- `vercel.json` - Deployment settings
- `src/app/layout.tsx` - Layout principale
- `src/lib/posts.ts` - Gestione contenuti

## 🎯 RISULTATO FINALE

**gabrielebalog.com sarà:**
- ⚡ **Velocissimo** (Next.js + Vercel Edge)
- 🔍 **SEO Ottimizzato** (Meta tags + Schema.org)
- 📱 **Mobile Perfect** (Responsive design)
- 🎨 **Professionale** (Design accademico)
- 📊 **Analytics Ready** (GA4 + Search Console)

**Il tuo posizionamento come autorità nel brain rot è assicurato!**

---

## 🚨 IMPORTANTE

**Prima del lancio finale:**
1. **BACKUP COMPLETO** WordPress esistente
2. **TEST** staging environment 
3. **VERIFICA** tutti redirect funzionano
4. **MONITOR** prime 48h per eventuali problemi

**Tempo stimato:** 2-4 ore per deployment completo