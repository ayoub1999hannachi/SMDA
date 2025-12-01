<template>
  <div class="min-h-screen flex flex-col items-center bg-gradient-to-b from-green-50 to-green-200 px-4 sm:px-6 lg:px-12 pt-20">

    <!-- Header Section -->
    <header class="text-center mb-16 max-w-4xl">
      <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-800 mb-4 animate-fadeIn">
        Welcome to MedFusion AI
      </h1>
      <p class="text-lg sm:text-xl lg:text-2xl text-gray-600 animate-fadeIn delay-200">
        Smart AI-assisted Medical Diagnosis Platform for Doctors, Patients, and Admins
      </p>
      <div class="mt-8 flex flex-col sm:flex-row gap-6 justify-center">
        <router-link
          to="/login"
          class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl shadow-lg flex items-center justify-center space-x-2 transition transform hover:-translate-y-1 hover:scale-105 font-semibold"
        >
          <i class="fas fa-sign-in-alt"></i>
          <span>Login</span>
        </router-link>

        <router-link
          to="/register"
          class="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl shadow-lg flex items-center justify-center space-x-2 transition transform hover:-translate-y-1 hover:scale-105 font-semibold"
        >
          <i class="fas fa-user-plus"></i>
          <span>Register</span>
        </router-link>
      </div>
    </header>

    <!-- Features Section -->
    <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl mb-20 px-2 sm:px-0">
      <div class="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 flex flex-col items-center text-center">
        <img src="" alt="Doctor Dashboard" class="w-20 h-20 mb-4"/>
        <h3 class="text-xl sm:text-2xl font-semibold mb-2">Doctor Dashboard</h3>
        <p class="text-gray-600 text-sm sm:text-base text-center">Manage patient reports, accept or reject, and add notes for better diagnosis tracking.</p>
      </div>

      <div class="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 flex flex-col items-center text-center">
        <img src="" alt="Patient Dashboard" class="w-20 h-20 mb-4"/>
        <h3 class="text-xl sm:text-2xl font-semibold mb-2">Patient Dashboard</h3>
        <p class="text-gray-600 text-sm sm:text-base text-center">Upload X-ray reports and view AI-generated results instantly in your personalized dashboard.</p>
      </div>

      <div class="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 flex flex-col items-center text-center">
        <img src="" alt="Admin Panel" class="w-20 h-20 mb-4"/>
        <h3 class="text-xl sm:text-2xl font-semibold mb-2">Admin Panel</h3>
        <p class="text-gray-600 text-sm sm:text-base text-center">Monitor all reports, track status, and manage users efficiently with complete control.</p>
      </div>
    </section>

    <!-- How It Works Section -->
    <section class="w-full max-w-6xl mb-20 px-2 sm:px-0">
      <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 text-center mb-12">How It Works</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div class="flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
          <img src="" alt="Upload" class="w-16 h-16 mb-4"/>
          <h3 class="font-semibold text-lg mb-2">Upload Reports</h3>
          <p class="text-gray-600 text-sm sm:text-base">Patients upload their X-ray reports in a few clicks.</p>
        </div>
        <div class="flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
          <img src="" alt="AI Analysis" class="w-16 h-16 mb-4"/>
          <h3 class="font-semibold text-lg mb-2">AI Analysis</h3>
          <p class="text-gray-600 text-sm sm:text-base">AI processes the reports and generates accurate results instantly.</p>
        </div>
        <div class="flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
          <img src="" alt="Results" class="w-16 h-16 mb-4"/>
          <h3 class="font-semibold text-lg mb-2">View Results</h3>
          <p class="text-gray-600 text-sm sm:text-base">Doctors and patients can view results via their personalized dashboards.</p>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="w-full max-w-6xl mb-20 px-2 sm:px-0">
      <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 text-center mb-12">What Our Users Say</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 text-center">
          <p class="text-gray-600 italic mb-4">"MedFusion AI has revolutionized the way I manage my patients. Highly recommended!"</p>
          <h3 class="font-semibold text-gray-800">Dr. Sarah L.</h3>
        </div>
        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 text-center">
          <p class="text-gray-600 italic mb-4">"Instant AI results saved me hours of work and improved my diagnosis accuracy."</p>
          <h3 class="font-semibold text-gray-800">Patient Ahmed M.</h3>
        </div>
        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 text-center">
          <p class="text-gray-600 italic mb-4">"The admin panel makes monitoring reports and users super easy."</p>
          <h3 class="font-semibold text-gray-800">Admin Lina K.</h3>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="w-full bg-gray-800 text-gray-200 py-12">
      <div class="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 class="font-bold text-lg mb-4">MedFusion AI</h3>
          <p>Smart AI-assisted medical diagnosis platform connecting doctors and patients efficiently.</p>
        </div>
        <div>
          <h3 class="font-bold text-lg mb-4">Links</h3>
          <ul>
            <li><router-link to="/" class="hover:text-green-400 transition">Home</router-link></li>
            <li><router-link to="/login" class="hover:text-green-400 transition">Login</router-link></li>
            <li><router-link to="/register" class="hover:text-green-400 transition">Register</router-link></li>
          </ul>
        </div>
        <div>
          <h3 class="font-bold text-lg mb-4">Contact</h3>
          <p>Email: ahannachi193@gmail.com</p>
          <p>Phone: +216 27 495 606</p>
          <div class="flex space-x-4 mt-4">
            <a href="#" class="hover:text-green-400 transition"><i class="fab fa-facebook"></i></a>
            <a href="#" class="hover:text-green-400 transition"><i class="fab fa-twitter"></i></a>
            <a href="#" class="hover:text-green-400 transition"><i class="fab fa-linkedin"></i></a>
          </div>
        </div>
      </div>
      <p class="text-center text-sm mt-8">&copy; 2025 MedFusion AI — All Rights Reserved</p>
    </footer>

  </div>
</template>

<script>
export default {
  name: 'Home',
};
</script>

<style>
/* Fade-in animation */
@keyframes fadeIn {
  0% { opacity: 0; transform: translateY(-10px); }
  100% { opacity: 1; transform: translateY(0); }
}

.animate-fadeIn {
  animation: fadeIn 1s ease forwards;
}

.animate-fadeIn.delay-200 {
  animation-delay: 0.2s;
}
</style>
