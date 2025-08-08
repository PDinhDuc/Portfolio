<template>
  <div>
    <Navbar/>
    <main>
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script lang="ts" setup>
//  
</script>

<style scoped>
main {
  min-height: 80vh;
}
</style>
