<template>
  <div >
  <Navbar @change-lang="setLang" :lang="locale" />
     <transition name="fade-slide" mode="out-in">
  <router-view/>
  </transition>
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue';
import { ref, provide } from 'vue';
import { useI18n } from './composables/useI18n';

export default {
  components: { Navbar },
  setup() {
    const { locale, t, setLocale } = useI18n();
    // provide translation to children (optional) or use composable.
    provide('t', t);
    return { locale, setLang: setLocale };
  }
};
</script>

<style>
.fade-slide-enter-from { opacity: 0; transform: translateY(8px); }
.fade-slide-enter-active { transition: all 240ms cubic-bezier(.2,.9,.2,1); }
.fade-slide-leave-to { opacity: 0; transform: translateY(-8px); transition: all 200ms ease; }
</style>