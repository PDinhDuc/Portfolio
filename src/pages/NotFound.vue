<template>
  <div class="not-found d-flex flex-column justify-content-center align-items-center vh-100 text-white">
    <h1 class="display-1 fw-bold">404</h1>
    <p class="fs-4">Page Not Found</p>
    <button class="btn btn-light mt-3" @click="goBack">
      ← Go Back
    </button>
  </div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const goBack = () => {
  router.back()
}
</script>

<style scoped>
.not-found {
  background: radial-gradient(circle at center, #0d0d0d 0%, #000000 100%);
  position: relative;
  overflow: hidden;
}

.not-found::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: 
    repeating-linear-gradient(60deg, rgba(255,255,255,0.05) 1px, transparent 2px),
    repeating-linear-gradient(-60deg, rgba(255,255,255,0.05) 1px, transparent 2px);
  background-size: 50px 50px;
  pointer-events: none;
}
</style>
