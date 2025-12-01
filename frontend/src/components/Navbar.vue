<template>
  <nav class="bg-white shadow-md fixed w-full z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <!-- Logo -->
        <div class="flex-shrink-0 flex items-center">
          <router-link to="/" class="text-2xl font-bold text-green-600 flex items-center space-x-2">
            <i class="fas fa-stethoscope"></i>
            <span>MedFusion AI</span>
          </router-link>
        </div>

        <!-- Desktop Menu -->
        <div class="hidden md:flex space-x-6 items-center">
          <router-link to="/" class="text-gray-700 hover:text-green-600 transition">Home</router-link>
          <router-link to="/dashboard" class="text-gray-700 hover:text-green-600 transition">Dashboard</router-link>
          <router-link to="/reports" class="text-gray-700 hover:text-green-600 transition">Reports</router-link>
          <router-link to="/login" class="text-gray-700 hover:text-green-600 transition flex items-center space-x-1">
            <i class="fas fa-sign-in-alt"></i><span>Login</span>
          </router-link>
          <router-link to="/register" class="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 flex items-center space-x-1">
            <i class="fas fa-user-plus"></i><span>Register</span>
          </router-link>
        </div>

        <!-- Mobile Menu Button -->
        <div class="flex md:hidden items-center">
          <button @click="open = !open" class="text-gray-700 hover:text-green-600 focus:outline-none">
            <i class="fas" :class="open ? 'fa-times' : 'fa-bars'"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide-fade">
      <div v-if="open" class="md:hidden bg-white shadow-md">
        <router-link to="/" class="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600 transition">Home</router-link>
        <router-link to="/dashboard" class="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600 transition">Dashboard</router-link>
        <router-link to="/reports" class="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600 transition">Reports</router-link>
        <router-link to="/login" class="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600 transition flex items-center space-x-1">
          <i class="fas fa-sign-in-alt"></i><span>Login</span>
        </router-link>
        <router-link to="/register" class="block px-4 py-2 bg-green-500 text-white rounded-lg m-2 text-center hover:bg-green-600 flex items-center justify-center space-x-1">
          <i class="fas fa-user-plus"></i><span>Register</span>
        </router-link>
      </div>
    </transition>
  </nav>
</template>

<script>
export default {
  name: 'Navbar',
  data() {
    return {
      open: false,
    };
  },
};
</script>

<style>
/* Slide-down animation for mobile menu */
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}
</style>
