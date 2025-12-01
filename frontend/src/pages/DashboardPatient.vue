<template>
  <div class="w-full h-full">
    <div class="bg-white/60 backdrop-blur-sm rounded-xl shadow-lg p-4 sm:p-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h2 class="text-2xl font-semibold">Patient Dashboard</h2>
          <p class="text-sm text-slate-500">Upload your X-ray and view finalized reports</p>
        </div>
      </div>

      <div class="mb-4">
        <label class="block mb-2 font-semibold">Upload X-ray</label>
        <input type="file" @change="onFile" class="block w-full mb-2" />
        <button @click="upload" class="bg-primary text-white px-4 py-2 rounded">Upload</button>
      </div>

      <h3 class="text-lg font-medium mt-6 mb-3">Accepted Reports</h3>
      <div v-if="reports.length === 0" class="text-slate-500 py-6 text-center">No accepted reports yet.</div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div v-for="r in reports" :key="r._id" class="bg-white p-4 rounded shadow">
          <div class="flex items-center justify-between">
            <div class="font-semibold">Report ID: {{ r._id }}</div>
            <div class="text-xs text-slate-600">{{ new Date(r.createdAt).toLocaleString() }}</div>
          </div>
          <div v-if="r.filePath" class="mt-2">
            <img :src="fileUrl(r.filePath)" class="w-full h-44 object-cover rounded" />
          </div>
          <div v-if="r.result" class="mt-2 text-sm">
            <strong>AI result:</strong>
            <pre class="bg-slate-50 p-2 rounded mt-1">{{ r.result }}</pre>
          </div>
          <div v-if="r.editedResult" class="mt-2">
            <strong>Doctor notes:</strong>
            <pre class="bg-slate-50 p-2 rounded mt-1">{{ r.editedResult }}</pre>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useApi } from '../composables/useApi';

export default {
  setup() {
    const { apiFetch } = useApi();
    const reports = ref([]);
    const file = ref(null);

    const onFile = (e) => { file.value = e.target.files?.[0] || null; };

    const upload = async () => {
      if (!file.value) return alert('Select a file');
      const form = new FormData();
      form.append('image', file.value);
      const token = localStorage.getItem('mf_token');
      const base = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
      try {
        const res = await fetch(base + '/reports', { method: 'POST', body: form, headers: token ? { Authorization: `Bearer ${token}` } : undefined });
        const data = await res.json();
        if (data.ok) { alert('Uploaded'); await loadReports(); } else alert(data.error || 'Error');
      } catch (e) { alert('Upload failed'); }
    };

    const loadReports = async () => {
      try {
        const data = await apiFetch('/reports/my');
        // patient receives accepted reports
        reports.value = data.reports || data || [];
      } catch (e) { console.error(e); }
    };

    const fileUrl = (p) => p && p.startsWith('http') ? p : (p ? (import.meta.env.VITE_API_BASE || 'http://localhost:4000') + '/' + p.replace(/^\/+/, '') : '');

    onMounted(loadReports);
    return { reports, onFile, upload, fileUrl };
  }
};
</script>
