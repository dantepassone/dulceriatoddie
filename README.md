# Dulcería Toddie

Sitio de presentación de Dulcería Toddie, emprendimiento artesanal de Dolores,
Provincia de Buenos Aires. La página no tiene carrito ni precios: todas las
consultas se derivan a WhatsApp.

## Empezar

Necesitás Node.js 22 o posterior y pnpm.

```bash
pnpm install
pnpm dev
```

Para crear la versión lista para publicar:

```bash
pnpm build
```

La configuración de contacto está centralizada en `lib/site-config.ts`. Allí se
pueden cambiar el número de WhatsApp, el correo, el usuario de Instagram, la
ubicación y los mensajes prearmados. El número ya configurado es
`5492245409371`, en formato internacional y sin símbolos.

## Fotografías

### Imagen principal

La foto de portada es opcional y debe llamarse exactamente:

```text
public/images/hero.jpg
```

Si ese archivo no existe, la portada muestra el logo sobre una composición de
marca. Para cambiar la portada, reemplazá `hero.jpg` por otra imagen con el mismo
nombre y volvé a compilar o publicar el sitio.

Recomendación: usar una foto horizontal de al menos 1800 × 1400 px, con los
productos principales centrados y espacio libre alrededor. Conviene que pese
menos de 500 KB.

### Galería automática

Todas las demás fotos se colocan dentro de:

```text
public/images/gallery/
```

Los nombres pueden ser cualquiera. Se aceptan `.jpg`, `.jpeg`, `.png`, `.webp`
y `.avif`; cualquier otro archivo se ignora. Al ejecutar `pnpm dev` o
`pnpm build`, el proyecto revisa esa carpeta y genera automáticamente la lista
de imágenes. No hay que editar el código.

- Para agregar una foto: copiala en `public/images/gallery/` y volvé a compilar
  o publicar.
- Para eliminar una foto: borrala de esa carpeta y volvé a compilar o publicar.
- Si la carpeta está vacía, la página sigue funcionando y muestra una invitación
  a visitar Instagram.
- El texto alternativo se crea a partir del nombre del archivo. Un nombre como
  `alfajores-de-maicena.jpg` produce un texto más útil que `IMG_2084.jpg`.

La galería se adapta a fotos verticales y horizontales, usa carga diferida y
permite ampliar y recorrer las imágenes desde un visor compatible con teclado y
celular.

Para una buena calidad, usar entre 1200 y 2000 px en el lado más largo. WebP o
AVIF suelen dar el mejor peso. Antes de subir fotos pesadas, exportarlas con una
calidad de 75–85 % y quitar metadatos innecesarios.

## Instagram

La página enlaza directamente al perfil y a las historias de
`@dulceria.toddie`. No se simula un feed con fotos manuales ni se usa scraping.

Un feed automático oficial requiere configurar una cuenta profesional, una
aplicación de Meta, permisos y credenciales que deben renovarse y guardarse de
forma segura. Por eso no se incluye hasta que la cuenta de Toddie tenga esa
configuración disponible. Si se agrega más adelante, los tokens deben guardarse
como variables de entorno del servicio de publicación y nunca en el repositorio.

## Publicación y dominio

La compilación genera el sitio dentro de `dist/`. El proyecto está preparado
para Sites y para un dominio personalizado como `dulceriatoddie.com.ar`. Cada
vez que se agreguen o eliminen fotos, hay que volver a compilar y publicar para
que el cambio aparezca online.
