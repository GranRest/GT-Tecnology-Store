# GT Technology Store

Tienda online frontend construida con React + Vite + Tailwind CSS. El catalogo se conecta a Firebase Firestore y la compra se cierra por WhatsApp.

## Lo que ya hace esta integracion

- Lee productos desde la coleccion `products`
- Lee categorias desde la coleccion `categories`
- Relaciona cada producto con su categoria usando el slug en `products.category`
- Muestra filtros por categoria sin depender de cambios en codigo
- Usa `image1`, `image2`, `image3`, `image4` para la galeria del producto
- Mantiene carrito en `localStorage`

## Estructura esperada en Firestore

### Coleccion `products`

- `name` (string)
- `price` (number)
- `stock` (number)
- `description` (string)
- `category` (string, slug de la categoria)
- `image1` (string)
- `image2` (string)
- `image3` (string)
- `image4` (string)
- `createdAt` (timestamp)
- `featured` (boolean, opcional)

### Coleccion `categories`

- `name` (string)
- `slug` (string)
- `createdAt` (timestamp)

## Relacion recomendada

- `products.category` debe coincidir exactamente con `categories.slug`
- Ejemplo:
  - categoria: `{ name: "Laptops", slug: "laptops" }`
  - producto: `{ category: "laptops" }`

## Reglas de Firestore

Tus reglas actuales bloquean toda lectura:

```txt
allow read, write: if false;
```

Con esas reglas la tienda no puede mostrar datos reales. Para esta tienda frontend sin login, necesitas permitir lectura publica solo a `products` y `categories`.

Ya te deje un archivo [firestore.rules](C:\Users\GRANREST TECNOLOGY\Documents\New project\firestore.rules) con una configuracion lista:

- lectura publica para `products`
- lectura publica para `categories`
- escritura bloqueada
- resto de colecciones bloqueadas

## Variables de entorno

Puedes usar las credenciales ya preparadas en `.env.example`.

1. Crea un archivo `.env` desde `.env.example`
2. Ejecuta la app normalmente

## Instalacion

```bash
npm install
npm run dev
```

## Build de produccion

```bash
npm run build
npm run preview
```

## Escalabilidad simple y ordenada

- Usa `categories.slug` como identificador estable
- No guardes el nombre de categoria dentro del producto
- Si creas una categoria nueva en Firestore, aparecera en filtros y catalogo sin cambiar codigo
- Si el catalogo crece mucho, el siguiente paso recomendado es filtrar desde Firestore con consultas por `category`

## Carpetas clave

```text
src/
  firebase/
  services/
  hooks/
  pages/
  components/
  data/
```
