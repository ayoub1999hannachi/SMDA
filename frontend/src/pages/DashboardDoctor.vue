<template>
  <div class="w-full h-full">
    <div class="bg-white/60 backdrop-blur-sm rounded-xl shadow-lg p-4 sm:p-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h2 class="text-2xl font-semibold">Doctor Dashboard</h2>
          <p class="text-sm text-slate-500">Review AI reports — edit, accept or reject</p>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-sm text-slate-600">Pending: <span class="font-semibold text-yellow-600">{{ stats.pending }}</span></div>
          <div class="text-sm text-slate-600">Assigned: <span class="font-semibold text-primary">{{ stats.assigned }}</span></div>
        </div>
      </div>

      <section>
        <h3 class="text-lg font-medium mb-3">Pending Reports</h3>
        <div v-if="reports.pending.length === 0" class="text-slate-500 py-8 text-center">No pending reports.</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <article v-for="r in reports.pending" :key="r._id" class="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition">
            <div class="p-3">
              <div class="flex items-start gap-3">
                <div class="flex-1">
                  <div class="text-sm text-slate-600">Patient</div>
                  <div class="font-semibold">{{ r.patientId.username }}</div>
                </div>
                <div class="text-xs px-2 py-1 rounded bg-yellow-100 text-yellow-800">Pending</div>
              </div>

              <div v-if="r.filePath" class="mt-3">
                <img :src="fileUrl(r.filePath)" class="w-full h-36 object-cover rounded" />
              </div>

              <div v-if="r.result" class="mt-3 text-xs text-slate-700">
                <strong>AI:</strong>
                <pre class="text-xs whitespace-pre-wrap break-words max-h-36 overflow-auto bg-slate-50 p-2 rounded mt-1">{{ r.result }}</pre>
              </div>

              <div class="mt-3 flex gap-2">
                <button @click="openEdit(r)" class="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 bg-accent text-white rounded hover:bg-indigo-600 transition">Edit Notes</button>
                <button @click="accept(r._id)" class="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition">Accept</button>
                <button @click="reject(r._id)" class="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition">Reject</button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section class="mt-6">
        <h3 class="text-lg font-medium mb-3">Assigned Reports</h3>
        <div v-if="reports.assigned.length === 0" class="text-slate-500 py-4">No assigned reports.</div>
        <div class="space-y-3">
          <div v-for="r in reports.assigned" :key="r._id" class="bg-white p-3 rounded shadow flex flex-col sm:flex-row gap-3">
            <div class="flex-1">
              <div class="text-sm text-slate-600">Patient</div>
              <div class="font-semibold">{{ r.patientId.username }}</div>
              <div v-if="r.editedResult" class="mt-2 text-sm text-slate-700">
                <strong>Notes:</strong>
                <pre class="bg-slate-50 p-2 rounded mt-1">{{ r.editedResult }}</pre>
              </div>
            </div>
            <div class="w-48">
              <img v-if="r.filePath" :src="fileUrl(r.filePath)" class="w-full h-28 object-cover rounded" />
            </div>
          </div>
        </div>
      </section>
    </div>

    <transition name="modal">
      <div v-if="modal.show" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div class="bg-white rounded-lg shadow-lg w-full max-w-2xl overflow-hidden">
          <div class="p-4 border-b">
            <h4 class="text-lg font-semibold">Edit Report Notes</h4>
          </div>
          <div class="p-4">
            <label class="text-sm text-slate-600">Notes</label>
            <textarea v-model="modal.notes" class="w-full min-h-[160px] border p-2 rounded mt-2"></textarea>
          </div>
          <div class="p-4 flex justify-end gap-2 border-t">
            <button @click="modal.show=false" class="px-4 py-2 rounded border">Cancel</button>
            <button @click="saveEdit" class="px-4 py-2 rounded bg-primary text-white">Save & Accept</button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useApi } from '../composables/useApi';

export default {
  setup() {
    const { apiFetch } = useApi();
    const reports = ref({ pending: [], assigned: [] });
    const stats = ref({ pending: 0, assigned: 0 });

    const loadReports = async () => {
      try {
        const data = await apiFetch('/reports/my');
        reports.value = data.reports || { pending: [], assigned: [] };
        stats.value.pending = reports.value.pending?.length || 0;
        stats.value.assigned = reports.value.assigned?.length || 0;
      } catch (e) { console.error(e); }
    };

    const accept = async (id) => {
      await apiFetch(`/reports/${id}`, { method: 'PATCH', body: { action: 'accepted' } });
      await loadReports();
    };
    const reject = async (id) => {
      await apiFetch(`/reports/${id}`, { method: 'PATCH', body: { action: 'rejected' } });
      await loadReports();
    };

    const modal = ref({ show: false, id: null, notes: '' });
    const openEdit = (r) => { modal.value = { show: true, id: r._id, notes: r.editedResult || '' }; };
    const saveEdit = async () => {
      await apiFetch(`/reports/${modal.value.id}`, { method: 'PATCH', body: { editedResult: modal.value.notes, action: 'accepted' } });
      modal.value.show = false;
      await loadReports();
    };

    const fileUrl = (p) => p && p.startsWith('http') ? p : (p ? (import.meta.env.VITE_API_BASE || 'http://localhost:4000') + '/' + p.replace(/^\/+/, '') : '');

    onMounted(loadReports);
    return { reports, stats, accept, reject, modal, openEdit, saveEdit, fileUrl };
  }
};
</script>

<style>
.modal-enter-active, .modal-leave-active { transition: opacity 200ms ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
