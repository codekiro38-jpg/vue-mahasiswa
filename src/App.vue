<template>
  <header class="menu">
    <RouterLink to="/">Mahasiswa</RouterLink>
    <RouterLink to="/matakuliah">Matakuliah</RouterLink>
    <RouterLink to="/tentang">Tentang</RouterLink>
  </header>

  <RouterView />
</template>

<style>
.menu {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.menu a {
  color: #4b5563;
  text-decoration: none;
}

.menu a.router-link-exact-active {
  color: #0891b2;
  font-weight: bold;
}
</style>
