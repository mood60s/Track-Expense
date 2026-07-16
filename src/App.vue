<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <v-app>
    <v-main>
      <section class="project">
        <RouterView />
      </section>
    </v-main>
  </v-app>
</template>
