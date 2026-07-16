<template>
  <h4 class="ma-0">Your Balance:</h4>
  <h3 class="ma-0 mb-5" id="balance">${{ salary.userLogin.salary }}</h3>
</template>

<script lang="ts" setup>
// * Get Salary;
import { loginInfo } from '@/stores/informationUser'
const salary = loginInfo()
</script>
