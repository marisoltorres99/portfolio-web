# Portfolio Web

Página personal desarrollada con React para promocionar mis servicios de desarrollo para negocios, con demos de cada uno.

## Tecnologías utilizadas

* React
* Vite
* JavaScript
* CSS
* Lucide React

## Secciones

* **Inicio:** presentación con botones para ver los servicios y contactarme.
* **Sobre mí:** línea de tiempo con los comienzos, la formación (Analista Universitaria de Sistemas, UTN) y la actualidad.
* **Servicios:** soluciones para negocios (gestión de turnos, control de stock, organización del negocio y control de ingresos), cada una vinculada a su demo.
* **Demos:** agrupadas por servicio. Mientras una demo no está publicada, su grupo muestra "Demo en desarrollo".
* **¿Tenés otra idea en mente?:** invitación a proponer sistemas a medida.
* **Contacto:** email (link `mailto:`), usuario de WhatsApp, ubicación y links a GitHub y LinkedIn.

## Características

* Página única con navegación por anclas y scroll suave
* Diseño responsive con tema oscuro
* Tarjetas con animaciones y efectos hover
* Servicios y demos conectados: cada servicio muestra "Ver demo" cuando tiene una publicada

## Agregar una demo

Las demos se cargan en el array `proyectos` de `src/App.jsx`. Cada entrada indica en `servicio` el id del servicio al que pertenece (1 Turnos, 2 Stock, 3 Organización, 4 Ingresos):

```js
{
  id: 1,
  servicio: 1,
  titulo: "Nombre de la demo",
  descripcion: "Descripción breve.",
  tecnologias: ["React", "Flask"],
  imagen: capturaImg,       // importada desde src/assets/
  demo: "https://...",
  github: "https://..."     // opcional
}
```

## Instalación y ejecución

Clonar repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
```

Entrar a la carpeta del proyecto:

```bash
cd portfolio-web
```

Instalar dependencias:

```bash
npm install
```

Iniciar servidor de desarrollo:

```bash
npm run dev
```

## Build de producción

```bash
npm run build
```

## Deploy

Deploy realizado con Vercel.
