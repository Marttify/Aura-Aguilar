# Aura E-commerce

Aplicación web de e-commerce desarrollada con **React**, **Vite** y **Firebase**.

## Requisitos

Antes de comenzar, asegúrate de tener instalado:

* Node.js (versión 18 o superior)
* npm

## Instalación

1. Clonar el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
```

2. Ingresar a la carpeta del proyecto:

```bash
cd nombre-del-proyecto
```

3. Instalar las dependencias:

```bash
npm install
```

## Configuración de Firebase

Crear un archivo `.env` en la raíz del proyecto y completar las variables correspondientes:

```env
VITE_API_KEY=
VITE_AUTH_DOMAIN=
VITE_PROJECT_ID=
VITE_STORAGE_BUCKET=
VITE_MESSAGING_SENDER_ID=
VITE_APP_ID=
VITE_MEASUREMENT_ID=
```

## Cargar productos

El proyecto incluye un script de **Node.js** para cargar los productos iniciales en Firebase.

Ubicarse en la carpeta donde se encuentra el archivo y ejecutar:

```bash
node uploadProducts.js
```

> Reemplazar `archivo.js` por el nombre del archivo correspondiente.

## Iniciar el proyecto

Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

Luego abrir el navegador en la dirección que mostrará Vite, generalmente:

```
http://localhost:5173
```

## Funcionalidades

* Listado de productos.
* Filtrado por categorías.
* Detalle de cada producto.
* Carrito de compras.
* Checkout.
* Generación de órdenes en Firebase.
* Consulta de productos por WhatsApp.

## Tecnologías utilizadas

* React
* React Router
* Firebase Firestore
* Vite
* CSS
* React Icons
