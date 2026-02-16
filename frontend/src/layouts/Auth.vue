<script setup lang="ts">
import { computed } from "vue";
import LanguageSelector from "@/components/Settings/UserInterface/LanguageSelector.vue";
import Notification from "@/components/common/Notifications/Notification.vue";
import { useAssetPath } from "@/composables/useAssetPath";
import storeHeartbeat from "@/stores/heartbeat";

const { asset } = useAssetPath();
const heartbeatStore = storeHeartbeat();

const containerStyle = computed(() => ({
  backgroundImage: `url("${asset('/assets/auth_background.svg')}")`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  maxWidth: "100vw",
}));
</script>

<template>
  <Notification />
  <v-container id="container" class="fill-height justify-center" :style="containerStyle">
    <router-view />
  </v-container>
  <div id="language-selector">
    <LanguageSelector density="compact" />
  </div>
  <span id="version" class="text-white text-subtitle-1 text-shadow">
    {{ heartbeatStore.value.SYSTEM.VERSION }}
  </span>
</template>

<style scoped>
#container {
  /* background styles now applied via inline style for URL_SUBPATH support */
}
#version {
  position: absolute !important;
  right: 15px !important;
  bottom: 10px !important;
}
#language-selector {
  position: absolute !important;
  left: 10px !important;
  bottom: 10px !important;
}
</style>
