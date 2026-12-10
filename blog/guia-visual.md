---
title: Guía visual de una entrada
date: 2026-12-10
description: Una entrada de ejemplo con todos los elementos que admite el blog.
draft: false
---

Esta entrada existe para probar el sistema de diseño completo: tipografía,
imágenes, citas, listas, código y tablas. Sirve como referencia antes de
publicar contenido real.

## Énfasis

**Negrita**, *cursiva*, ***negrita cursiva***, ~~tachado~~ y `código inline`.

## Imágenes

![Marcador de posición horizontal de 1200 por 675 píxeles](img/placeholder-wide.svg)

<figure>
  <img src="img/placeholder-square.svg" alt="Marcador de posición cuadrado de 800 por 800 píxeles">
  <figcaption>Pie de imagen: los pies usan la misma familia monoespaciada que las etiquetas.</figcaption>
</figure>

## Citas

> Una cita breve para comprobar el borde izquierdo y el color secundario.
>
> > Y una cita anidada, por si alguna vez hace falta.

## Listas

- Primer punto.
- Segundo punto.
  - Punto anidado.
  - Otro punto anidado.
- Tercer punto.

1. Paso uno.
2. Paso dos.
3. Paso tres.

- [x] Elemento completado.
- [ ] Elemento pendiente.

## Código

Un ejemplo de código en línea: `const saludo = 'hola';`.

```js
const saludo = 'hola';

function saludar(nombre) {
  return `${saludo}, ${nombre}`;
}

console.log(saludar('leon-rg'));
```

## Tabla

| Elemento | Estado | Notas |
| --- | --- | --- |
| Markdown | Listo | Se procesa en el build |
| Imágenes | Listo | SVG locales |
| Tablas | Listo | Con scroll horizontal en móvil |

## Enlaces y separadores

Un [enlace de ejemplo](https://example.com) y una línea divisoria:

---

El resto del contenido puede ser tan largo como haga falta.
