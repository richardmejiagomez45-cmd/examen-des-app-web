<!--
  App.vue - Componente raíz de la aplicación.
  Actúa como punto de entrada; las vistas se cargan mediante <router-view>.
-->
<template>
  <router-view />
</template>

<script setup>
// App.vue solo expone el router-view; el layout lo gestiona DashboardView
</script>

<style>
/* Variables de color KIA */
:root {
  --kia-red: #bb162b;
  --kia-dark: #2c2c2c;
  --kia-gray: #f4f4f4;
}

body {
  font-family: 'Segoe UI', Arial, sans-serif;
  background-color: var(--kia-gray);
}

/* Scrollbar personalizado */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: #f1f1f1; }
::-webkit-scrollbar-thumb { background: var(--kia-red); border-radius: 3px; }
</style>
