<script setup>
</script>

<template>
  <div class="min-h-screen bg-gray-100">

    <!-- Navbar -->
    <nav class="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex gap-8 h-14 items-center">

          <RouterLink to="/" class="relative font-medium text-gray-700 hover:text-blue-600 transition"
            active-class="text-blue-600 font-semibold nav-active">
            Home
          </RouterLink>

          <RouterLink to="/categories" class="relative font-medium text-gray-700 hover:text-blue-600 transition"
            active-class="text-blue-600 font-semibold nav-active">
            Categories
          </RouterLink>

        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="max-w-5xl mx-auto p-6">
      <div class="bg-white rounded-xl shadow-sm p-6">
        <RouterView />
      </div>
    </main>

  </div>
</template>

<style scoped>
.nav-active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -4px;
  height: 3px;
  background-color: #2563eb;
  border-radius: 9999px;
}
</style>