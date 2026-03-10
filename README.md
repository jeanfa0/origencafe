# ☕ OrigenCafé — Taller Angular 17

Aplicación Angular 17 para un emprendimiento de **café de especialidad**.

## 📦 Instalación

```bash
npm install
```

## 🔥 Configurar Firebase

1. Ve a [https://console.firebase.google.com](https://console.firebase.google.com)
2. Crea un proyecto nuevo (o usa uno existente)
3. En **Authentication** → activa el proveedor **Email/Password**
4. En **Firestore** → crea una base de datos en modo prueba
5. En **Configuración del proyecto** → copia las credenciales de tu app web
6. Pega los valores en `src/environments/environment.ts`

```ts
export const environment = {
  production: false,
  firebase: {
    apiKey: "TU_API_KEY",
    authDomain: "TU_PROJECT.firebaseapp.com",
    projectId: "TU_PROJECT_ID",
    storageBucket: "TU_PROJECT.appspot.com",
    messagingSenderId: "TU_SENDER_ID",
    appId: "TU_APP_ID"
  }
};
```

## 🚀 Ejecutar

```bash
ng serve
# Abrir: http://localhost:4200
```

## 📂 Estructura

```
src/app/
├── components/navbar/       → Navbar reutilizable con carrito + auth
├── pages/
│   ├── inicio/              → Landing page principal
│   ├── acerca/              → Misión, visión, equipo
│   ├── promocion/           → Catálogo con agregar al carrito
│   ├── ubicacion/           → Google Maps embed
│   ├── login/               → Autenticación Firebase
│   ├── registro/            → Registro Firebase + Firestore
│   ├── dashboard/           → Panel del usuario autenticado
│   └── carrito/             → Carrito de compras reactivo
├── services/
│   ├── auth.service.ts      → Firebase Auth + Firestore
│   └── carrito.service.ts   → Estado del carrito con BehaviorSubject
└── guards/
    └── auth.guard.ts        → Protege la ruta /dashboard
```

## 🧩 Tecnologías

- **Angular 17** (standalone components, new control flow `@if`, `@for`)
- **Bootstrap 5.3** + **Bootstrap Icons**
- **Firebase** (Authentication + Firestore)
- **AngularFire 17**
- Google Fonts: Playfair Display + DM Sans
