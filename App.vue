<template>
  <div id="app">
    <HomePage />
  </div>
</template>

<script setup lang="ts">
import HomePage from './pages/HomePage.vue'
</script>

<style>
:root {
  --primary-color: #4a6fa5;
  --primary-dark-color: #3a5a8c;
  --background-color: #f5f7fa;
  --text-color: #333333;
  --text-secondary-color: #666666;
  --border-color: #d1d9e6;
  --border-light-color: #e8edf3;
  --error-color: #e53935;
  --disabled-color: #b0bec5;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.6;
  color: var(--text-color);
  background-color: var(--background-color);
}

#app {
  min-height: 100vh;
}
</style>