<template>
  <div class="d-flex flex-column justify-center align-center">
    <v-number-input
      :reverse="false"
      controlVariant="default"
      label="Field Salary"
      :hideInput="false"
      class="w-100"
      inset
      variant="outlined"
      v-model="salary"
    ></v-number-input>
    <v-btn class="mx-auto w-50" @click="addSalary">Add Salary</v-btn>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
const salary = ref()
import { loginInfo } from '@/stores/informationUser'
const login = loginInfo()
const addSalary = (): void => {
  if (!salary.value || salary.value < 1) return
  const currentSallary = Number(sessionStorage.getItem('salary')) || 0
  const totalSalary = currentSallary + salary.value
  sessionStorage.setItem('salary', totalSalary.toString())
  login.userLogin.salary = totalSalary
  salary.value = null
}
</script>
