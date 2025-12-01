<template>
<div class="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-green-100 to-green-300 px-4 sm:px-6 lg:px-8 pt-10 sm:pt-24 lg:pt-20">
    <div class="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
      <h1 class="text-3xl font-bold text-green-600 mb-6 text-center flex items-center justify-center space-x-2">
        <i class="fas fa-user-plus"></i>
        <span>Register</span>
      </h1>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <div>
          <label class="block text-gray-700 mb-1">Username</label>
          <input v-model="username" type="text" required
                 class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"/>
        </div>

        <div>
          <label class="block text-gray-700 mb-1">Email</label>
          <input v-model="email" type="email" required
                 class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"/>
        </div>

        <div>
          <label class="block text-gray-700 mb-1">Password</label>
          <input v-model="password" type="password" required
                 class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"/>
        </div>

        <div>
          <label class="block text-gray-700 mb-1">Role</label>
          <select v-model="role"
                  class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none">
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button type="submit"
                class="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg transition duration-300">
          Register
        </button>

        <p class="text-green-600 mt-2 text-center" v-if="msg">{{ msg }}</p>
      </form>

      <p class="mt-4 text-center text-gray-600">
        Already have an account?
        <router-link to="/login" class="text-green-600 hover:underline">Login</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  name: 'Register',
  data() {
    return {
      username: '',
      email: '',
      password: '',
      role: 'patient',
      msg: ''
    };
  },
  methods: {
    async handleRegister() {
      try {
        const res = await axios.post('http://localhost:4000/api/auth/register', {
          username: this.username,
          email: this.email,
          password: this.password,
          role: this.role
        });
        if(res.data.success){
          this.msg = 'Registered successfully! You can login.';
          this.username = this.email = this.password = '';
          this.role = 'patient';
        } else {
          this.msg = res.data.message || 'Registration failed';
        }
      } catch(err){
        this.msg = err.response?.data?.message || err.message;
      }
    }
  }
}
</script>
