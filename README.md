# ✈️ **AirportSearch**
### *A fast, intuitive airport lookup web application built with Next.js & Mantine*

![License](https://img.shields.io/badge/license-MIT-green.svg)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![Mantine](https://img.shields.io/badge/Mantine-UI-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Static Export](https://img.shields.io/badge/Static%20Export-Next.js-orange)

---

## 🌍 Overview

**AirportSearch** is a lightweight and high-performance airport lookup tool designed for travelers, aviation enthusiasts, and aviation professionals.

With a sleek and responsive interface powered by **Next.js** and **Mantine**, it allows users to instantly search airports by:

- **Airport name**
- **ICAO/IATA code**
- **City**

AirportSearch is fully static-export ready and optimized for fast global deployments through Nginx, Cloudflare Pages, Netlify, Vercel (static), GitHub Pages, or any static hosting system.

---

# 🚀 Features

- ⚡ **Real-time airport search** using a fast backend API
- 🎨 **Smooth and modern UI** based on Mantine
- 🔒 **API key injection** at build time
- 📦 **Static export support** (`next export`)
- 🧩 **Storybook integration** for isolated UI development
- ✔️ **Jest + React Testing Library** preconfigured
- 🧹 **ESLint + Prettier** with Mantine coding standards
- 📊 **Bundle analyzer** for performance insights
- 🔧 **PostCSS + mantine preset** for powerful styling

---

# 📸 Screenshots

> *(Replace the following placeholders with your actual screenshots)*

| Home Page                                | Search        |
|------------------------------------------|---------------|
| ![Home](./Screenshot_Airportsearch1.png) | ![Search](./Screenshot_Airportsearch2.png) |

---

# 🧰 Tech Stack

### **Frontend**
- Next.js (App Router)
- Mantine UI
- TypeScript
- Axios

### **Developer Tools**
- Storybook
- Jest + React Testing Library
- ESLint (Mantine configuration)
- Prettier
- PostCSS with mantine preset

---

# 📦 Installation & Setup

### 1. Clone the repo
```bash
git clone https://github.com/<username>/airportsearch.git
cd airportsearch
```
# 🏗️ Production Build & Static Export

### **Build the app:**
```bash
yarn build
```
### **Export the app as static files:**
```bash
yarn export
```
### **Output directory:**
```bash
/out
```
Upload this folder to any static hosting provider.

# 📁 Project Structure
```
/
├─ app/                     # Next.js App Router pages
├─ components/              # Reusable UI components
├─ data/                    # Data models, global state (Jotai)
├─ services/                # API services (Axios)
├─ public/                  # Static assets
├─ storybook/               # Storybook configuration
└─ styles/                  # Global styles and PostCSS config
```
# 🧪 Testing & Quality
### **Run tests:**
```bash
yarn test
```
### **Run Storybook:**
```bash
yarn storybook
```
### **Lint code:**
```bash
yarn lint
```
### **Format code:**
```bash
yarn prettier:write
```
### **Type checking:**
```bash
yarn typecheck
```

# 📤 Deployment

```bash
yarn build && yarn export
```
Deploy the `/out` folder to:

- Nginx
- Netlify
- Cloudflare Pages
- Vercel (static)
- GitHub Pages
- Any S3-style static hosting

### **Example Nginx Configuration:**

```nginx
server {
    listen 80;
    server_name airportsearch.example.com;

    root /var/www/airportsearch/out;
    index index.html;

    location / {
        try_files $uri $uri/ $uri.html =404;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:8000/;
    }
}
```
## 🗺️ Roadmap

- 🌐 Internationalization (multi-language support)
- 📱 PWA with offline caching
- 🧭 Interactive airport map (OpenStreetMap / Leaflet)
- 🛰️ Integration with real-time flight data
- 🎨 Custom theme editor
- 📝 Airport detail pages


## 🤝 Contributing

Contributions are welcome!
-	Fork the repository
-	Create a feature branch
-	Commit your changes
-	Open a Pull Request

Please run linting and tests before submitting.

## 📄 License
This project is licensed under the MIT License. See the [LICENSE](LICENSE.md) file for details.