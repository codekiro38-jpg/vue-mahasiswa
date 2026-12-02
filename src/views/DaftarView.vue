<script setup>
import { ref, computed } from 'vue'
import { daftar, hapus } from '../store.js'
import KartuMahasiswa from '../components/KartuMahasiswa.vue'

const filterSemester = ref(null) // null = semua semester

const tampil = computed(() => {
  if (filterSemester.value === null) return daftar.value
  return daftar.value.filter((m) => m.semester === filterSemester.value)
})
</script>

<template>
  <h1>Daftar Mahasiswa</h1>

  <div class="filter">
    <button @click="filterSemester = null" :class="{ aktif: filterSemester === null }">Semua</button>
    <button @click="filterSemester = 4" :class="{ aktif: filterSemester === 4 }">Semester 4</button>
    <button @click="filterSemester = 6" :class="{ aktif: filterSemester === 6 }">Semester 6</button>
  </div>

  <p v-if="tampil.length === 0" class="kosong">Tidak ada mahasiswa untuk filter ini.</p>

  <div v-else class="daftar">
    <KartuMahasiswa v-for="m in tampil" :key="m.id" v-bind="m" @hapus="hapus" />
  </div>
</template>

<style>
.filter {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.filter .aktif {
  background: #0891b2;
  color: #fff;
}

.daftar {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}

.kosong {
  color: #6b7280;
}
</style>
