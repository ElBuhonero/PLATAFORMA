
<script setup>
import { computed, ref } from 'vue'

const categorias = [
  'Todos',
  'Tecnología',
  'Educación',
  'Colección'
]

const categoriaActiva = ref('Todos')

const productos = [
  {
    id: 1,
    nombre: 'Producto de tecnología',
    precio: 12990,
    categoria: 'Tecnología'
  },
  {
    id: 2,
    nombre: 'Producto educativo',
    precio: 8990,
    categoria: 'Educación'
  },
  {
    id: 3,
    nombre: 'Producto especial',
    precio: 24990,
    categoria: 'Colección'
  }
]

const productosFiltrados = computed(() => {
  if (categoriaActiva.value === 'Todos') {
    return productos
  }

  return productos.filter(
    producto => producto.categoria === categoriaActiva.value
  )
})

const formatoPrecio = precio =>
  new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(precio)
</script>

<template>
  <main class="tienda">
    <header class="cabecera">
      <span>PLATAFORMA / CATÁLOGO</span>
      <h1>Explora nuestra tienda.</h1>
      <p>Descubre productos, herramientas y nuevas posibilidades.</p>
    </header>

    <nav class="categorias">
      <button
        v-for="categoria in categorias"
        :key="categoria"
        :class="{ activa: categoriaActiva === categoria }"
        @click="categoriaActiva = categoria"
      >
        {{ categoria }}
      </button>
    </nav>

    <section class="productos">
      <article
        v-for="producto in productosFiltrados"
        :key="producto.id"
        class="producto"
      >
        <div class="imagen">
          <span>PRODUCTO {{ producto.id }}</span>
        </div>

        <div class="informacion">
          <small>{{ producto.categoria }}</small>
          <h2>{{ producto.nombre }}</h2>
          <strong>{{ formatoPrecio(producto.precio) }}</strong>
          <button class="comprar">Ver producto</button>
        </div>
      </article>
    </section>
  </main>
</template>

<style scoped>
.tienda {
  min-height: 100vh;
  padding: 65px 8%;
  background: #0b1020;
  color: white;
}

.cabecera span {
  color: #70b8ff;
  font-size: 11px;
  letter-spacing: 2px;
}

.cabecera h1 {
  font-size: clamp(36px, 5vw, 55px);
  margin-bottom: 12px;
}

.cabecera p {
  color: #aeb9ce;
}

.categorias {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 45px 0 30px;
}

.categorias button {
  padding: 11px 20px;
  color: #c4cce0;
  background: #151e32;
  border: 1px solid #293650;
  border-radius: 25px;
  cursor: pointer;
}

.categorias button.activa {
  color: #0b1020;
  background: #70b8ff;
  border-color: #70b8ff;
}

.productos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 25px;
}

.producto {
  overflow: hidden;
  background: #151e32;
  border: 1px solid #293650;
  border-radius: 12px;
}

.imagen {
  height: 190px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #263e6d, #151e32);
  color: #aeb9ce;
  font-size: 12px;
  letter-spacing: 2px;
}

.informacion {
  padding: 22px;
}

.informacion small {
  color: #70b8ff;
}

.informacion h2 {
  font-size: 19px;
}

.informacion strong {
  display: block;
  margin: 20px 0;
  font-size: 20px;
}

.comprar {
  width: 100%;
  padding: 12px;
  color: #0b1020;
  background: #70b8ff;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
}
</style>
