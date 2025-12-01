<template>
  <div class="w-full h-full">
    <div class="bg-white/60 backdrop-blur-sm rounded-xl shadow-lg p-4 sm:p-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h2 class="text-2xl font-semibold">Admin Dashboard</h2>
          <p class="text-sm text-slate-500">Overview of platform reports and activity</p>
        </div>
        <div class="flex items-center gap-4">
          <div class="text-sm text-slate-600">Total: <span class="font-semibold">{{ stats.total }}</span></div>
          <div class="text-sm text-slate-600">Accepted: <span class="font-semibold text-green-600">{{ stats.accepted }}</span></div>
          <div class="text-sm text-slate-600">Pending: <span class="font-semibold text-yellow-600">{{ stats.pending }}</span></div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-white rounded-lg shadow p-4">
          <h4 class="font-medium mb-2">Recent Reports</h4>
          <div v-if="reports.length === 0" class="text-slate-500 py-6 text-center">No reports yet.</div>
          <ul class="space-y-2">
            <li v-for="r in reports" :key="r._id" class="p-2 border rounded flex items-start gap-3">
              <div class="flex-1">
                <div class="flex items-center justify-between">
                  <div class="font-semibold">{{ r.patientId?.username || '—' }}</div>
                  <div class="text-xs px-2 py-1 rounded" :class="statusClass(r.status)">{{ r.status }}</div>
                </div>
                <div class="text-xs text-slate-600 mt-1">Doctor: {{ r.doctorId?.username || '-' }}</div>
                <div v-if="r.editedResult" class="mt-2 text-sm text-slate-700 bg-slate-50 p-2 rounded">{{ r.editedResult }}</div>
              </div>
              <div class="w-20">
                <img v-if="r.filePath" :src="fileUrl(r.filePath)" class="w-full h-14 object-cover rounded" />
              </div>
            </li>
          </ul>
        </div>

        <div class="bg-white rounded-lg shadow p-4">
          <h4 class="font-medium mb-2">Platform Controls</h4>
          <p class="text-sm text-slate-600">Quick actions & monitoring</p>
          <div class="mt-4 flex flex-col gap-3">
            <button class="w-full px-4 py-2 rounded bg-accent text-white">View full logs</button>
            <button class="w-full px-4 py-2 rounded border">Manage users</button>
            <button class="w-full px-4 py-2 rounded bg-red-500 text-white">Emergency stop (demo)</button>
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
    const stats = ref({ total: 0, pending: 0, accepted: 0 });

    const load = async () => {
      try {
        const res = await apiFetch('/reports/my'); // admin returns all
        reports.value = res.reports || [];
        const s = await apiFetch('/reports/stats');
        stats.value = s.stats || { total: 0, pending: 0, accepted: 0 };
      } catch (e) { console.error(e); }
    };

    const fileUrl = (p) => p && p.startsWith('http') ? p : (p ? (import.meta.env.VITE_API_BASE || 'http://localhost:4000') + '/' + p.replace(/^\/+/, '') : '');
    const statusClass = (s) => {
      if (s === 'accepted') return 'bg-green-100 text-green-800 text-xs';
      if (s === 'pending') return 'bg-yellow-100 text-yellow-800 text-xs';
      return 'bg-red-100 text-red-800 text-xs';
    };

    onMounted(load);
    return { reports, stats, fileUrl, statusClass };
  }
};
</script>
