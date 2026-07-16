<template>
  <h3 class="title ma-0">Welcome {{ name }}</h3>
  <p class="ma-0" style="color: #777">Logged In</p>
  <div class="time">
    <p>Current Time:{{ now.toLocaleTimeString() }}</p>
  </div>
  <p class="description ma-0">Track your Expense</p>
</template>
<script setup lang="ts">
  import { computed, ref } from 'vue'
  import { loginInfo } from '@/stores/informationUser'
  const login = loginInfo()
  const name = computed(() => login.getName)
  const now = ref<Date>(new Date())
  setInterval(() => {
    now.value = new Date()
  }, 1000)
</script>
