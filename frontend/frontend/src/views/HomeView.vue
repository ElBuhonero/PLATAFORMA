<script setup>
const nombrePlataforma = 'PLATAFORMA'

const secciones = [
  'Inicio',
  'Tienda',
  'Aprender',
  'Recursos',
  'Contacto'
]
</script>

<template>
  <div class="pagina">

    <header class="encabezado">
      <a href="#" class="logo">{{ nombrePlataforma }}</a>

      <nav>
        <a
          v-for="seccion in secciones"
          :key="seccion"
          href="#"
        >
          {{ seccion }}
        </a>
      </nav>

      <button class="boton-cuenta">
        Mi cuenta
      </button>
    </header>

    <main>
      <section class="portada">
        <div class="contenido-portada">
          <span class="etiqueta">TECNOLOGÍA · CONOCIMIENTO · INNOVACIÓN</span>

          <h1>
            Un mundo de posibilidades
            <span>comienza aquí.</span>
          </h1>

          <p>
            Explora productos, descubre conocimientos y encuentra
            nuevas herramientas para desarrollar tus ideas.
          </p>

          <div class="acciones">
            <button class="boton-principal">Explorar tienda</button>
            <button class="boton-secundario">Conocer más</button>
          </div>
        </div>
      </section>

      <section class="destacados">
        <span class="etiqueta">NUESTRA PLATAFORMA</span>
        <h2>Mucho más que una tienda.</h2>

        <div class="tarjetas">
          <article class="tarjeta">
            <div class="icono">◇</div>
            <h3>Tienda</h3>
            <p>Productos, novedades y soluciones en un solo lugar.</p>
          </article>

          <article class="tarjeta">
            <div class="icono">⌘</div>
            <h3>Aprendizaje</h3>
            <p>Conocimientos, tutoriales y contenidos educativos.</p>
          </article>

          <article class="tarjeta">
            <div class="icono">◎</div>
            <h3>Comunidad</h3>
            <p>Comunicación y acompañamiento para nuestros usuarios.</p>
          </article>
        </div>
      </section>
    </main>

    <footer>
      © 2026 {{ nombrePlataforma }} · Todos los derechos reservados.
    </footer>

  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background: #0b1020;
  color: #ffffff;
}

button {
  cursor: pointer;
  font: inherit;
}

.pagina {
  min-height: 100vh;
}

.encabezado {
  min-height: 82px;
  padding: 0 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  border-bottom: 1px solid #ffffff16;
}

.logo {
  color: white;
  text-decoration: none;
  font-size: 21px;
  font-weight: 800;
  letter-spacing: 2px;
}

.encabezado nav {
  display: flex;
  gap: 30px;
}

.encabezado nav a {
  color: #b9c1d5;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

.encabezado nav a:hover {
  color: white;
}

.boton-cuenta {
  padding: 11px 20px;
  color: white;
  background: transparent;
  border: 1px solid #64708a;
  border-radius: 7px;
}

.portada {
  min-height: 550px;
  padding: 100px 10%;
  display: flex;
  align-items: center;
  background:
    radial-gradient(ellipse at 80% 40%, #263e6d 0%, transparent 45%),
    linear-gradient(120deg, #10182c, #0b1020);
}

.contenido-portada {
  max-width: 720px;
}

.etiqueta {
  color: #70b8ff;
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 2px;
}

.portada h1 {
  margin: 25px 0;
  font-size: clamp(38px, 6vw, 68px);
  line-height: 1.08;
  letter-spacing: -2px;
}

.portada h1 span {
  display: block;
  color: #70b8ff;
}

.portada p {
  max-width: 550px;
  color: #b9c1d5;
  font-size: 17px;
  line-height: 1.8;
}

.acciones {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 32px;
}

.boton-principal,
.boton-secundario {
  padding: 15px 24px;
  border-radius: 7px;
  font-weight: bold;
}

.boton-principal {
  color: #0b1020;
  background: #70b8ff;
  border: 1px solid #70b8ff;
}

.boton-secundario {
  color: white;
  background: transparent;
  border: 1px solid #64708a;
}

.destacados {
  padding: 85px 10%;
}

.destacados h2 {
  margin: 15px 0 40px;
  font-size: 34px;
}

.tarjetas {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.tarjeta {
  padding: 30px;
  background: #151e32;
  border: 1px solid #293650;
  border-radius: 12px;
}

.icono {
  color: #70b8ff;
  font-size: 35px;
}

.tarjeta h3 {
  margin-bottom: 10px;
}

.tarjeta p {
  color: #aeb9ce;
  line-height: 1.7;
}

footer {
  padding: 28px;
  color: #8f9bb1;
  text-align: center;
  border-top: 1px solid #ffffff16;
  font-size: 13px;
}

@media (max-width: 750px) {
  .encabezado {
    padding: 20px 5%;
    flex-wrap: wrap;
  }

  .encabezado nav {
    order: 3;
    width: 100%;
    overflow-x: auto;
    gap: 20px;
    padding: 8px 0;
  }

  .portada {
    padding: 75px 7%;
  }

  .destacados {
    padding: 65px 7%;
  }

  .tarjetas {
    grid-template-columns: 1fr;
  }
}
</style>
