<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { daftar } from '../store.js'

const route = useRoute()
const mhs = computed(() => daftar.value.find((m) => m.id === Number(route.params.id)))
</script>

<template>
  <section v-if="mhs">
    <h1>{{ mhs.nama }}</h1>
    <p>NIM: {{ mhs.nim }}</p>
    <p>Semester {{ mhs.semester }} - IPK {{ mhs.ipk.toFixed(2) }}</p>
  </section>

  <p v-else>Mahasiswa tidak ditemukan.</p>

  <RouterLink to="/">&larr; Kembali ke daftar</RouterLink>
</template>
