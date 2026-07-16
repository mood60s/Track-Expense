<template>
  <h3 class="title text-center">Add new Transaction</h3>
  <hr />
  <v-form @submit.prevent="onSubmit" class="d-flex flex-column">
    <v-text-field v-model="text" class="my-input" clearable label="Enter text"></v-text-field>
    <h3 class="text-center mt-0 mb-1">Amount</h3>
    <v-number-input
      class="my-input text-start"
      :reverse="false"
      controlVariant="split"
      label="Write Price"
      :hideInput="false"
      :inset="false"
      v-model="amount"
    ></v-number-input>
    <v-btn type="submit" hide-details class="mx-auto w-50">add Transaction</v-btn>
  </v-form>
  <div class="error mt-4 mb-4" v-if="error == false">
    <v-alert type="error">
      <v-alert-title>There a error Is empty field Or Salary not enough</v-alert-title>
    </v-alert>
  </div>
  <div class="error mt-4 mb-4" v-else-if="error">
    <v-alert type="success" variant="outlined">
      <v-alert-title>Success</v-alert-title>
    </v-alert>
  </div>
</template>

<script lang="ts" setup>
// Import bulit in functions
import { ref } from 'vue'
import { loginInfo } from '@/stores/informationUser'
const Login = loginInfo()
const emit = defineEmits(['SubmitData'])
// variables,
const text = ref<string>('')
const amount = ref<number | null>(null)
const error = ref<boolean | null>(null)
// <Methods>
const DidisSuccess = (behavior: null | boolean) => {
  error.value = behavior
  setTimeout(() => {
    error.value = null
  }, 1000)
}
const onSubmit = () => {
  if (!text.value || !amount.value || +Login.userLogin.salary < amount.value || amount.value < 0) {
    DidisSuccess(false)
    text.value = ''
    amount.value = null
    return
  }
  const Data = {
    text: text.value,
    amount: amount.value,
  }
  emit('SubmitData', Data)
  // oxlint-disable-next-line no-unused-expressions
  Login.userLogin.salary = +Login.userLogin.salary - amount.value
  sessionStorage.setItem('salary', String(Login.userLogin.salary))
  text.value = ''
  amount.value = null
  DidisSuccess(true)
}
</script>
