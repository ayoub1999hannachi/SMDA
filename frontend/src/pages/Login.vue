<template>
  <div class="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-green-100 to-green-300 px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 lg:pt-32">
    <div class="bg-white shadow-xl rounded-3xl p-10 w-full max-w-lg md:max-w-md lg:max-w-sm mx-auto transform transition duration-500 hover:scale-105">
      
      <h1 class="text-4xl md:text-3xl font-bold text-green-600 mb-8 text-center flex items-center justify-center space-x-3">
        <i class="fas fa-sign-in-alt"></i>
        <span>Login</span>
      </h1>

      <form @submit.prevent="handleLogin" class="space-y-5">
        <div>
          <label class="block text-gray-700 mb-2 font-semibold">Username</label>
          <input v-model="username" type="text" required
                 class="w-full px-5 py-3 border rounded-2xl focus:ring-2 focus:ring-green-400 focus:outline-none transition duration-300"/>
        </div>

        <div>
          <label class="block text-gray-700 mb-2 font-semibold">Password</label>
          <input v-model="password" type="password" required
                 class="w-full px-5 py-3 border rounded-2xl focus:ring-2 focus:ring-green-400 focus:outline-none transition duration-300"/>
        </div>

        <button type="submit"
                class="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-2xl transition duration-300 text-lg">
          Login
        </button>

        <p class="text-red-500 mt-2 text-center" v-if="error">{{ error }}</p>
      </form>

      <p class="mt-6 text-center text-gray-600 text-sm">
        Don't have an account?
        <router-link to="/register" class="text-green-600 font-semibold hover:underline">Register</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  name: 'Login',
  data() {
    return {
      username: '',
      password: '',
      error: ''
    };
  },
  methods: {
    async handleLogin() {
      this.error = '';
      try {
        const res = await axios.post('http://localhost:4000/api/auth/login', {
          username: this.username,
          password: this.password
        });
        if(res.data.success){
          localStorage.setItem('token', res.data.token);
          this.$router.push('/dashboard');
        } else {
          this.error = res.data.message || 'Login failed';
        }
      } catch (err) {
        this.error = err.response?.data?.message || err.message;
      }
    }
  }
}
</script>
