<template>
  <v-container fluid>
    <v-container class="pt-16 pb-16">
      <v-row class="justify-center">
        <v-col cols="12" md="6">
          <InComeExpness />
          <AddTransaction @SubmitData="handleSubmit" />
        </v-col>
        <v-col cols="12" md="6">
          <TransactionList :transactions="transactions" @deleteTrans="handleDelete" />
        </v-col>
        <v-col cols="12">
          <SideBar />
        </v-col>
      </v-row>
    </v-container>
  </v-container>
</template>
<script setup lang="ts">
import InComeExpness from '@/components/InComeExpness.vue'
import TransactionList from '@/components/TransactionList.vue'
import AddTransaction from '@/components/AddTransaction.vue'
import SideBar from '@/components/SideBar.vue'
//  Import Bulit in functions
import { ref, onMounted } from 'vue'
interface Transaction {
  id: number
  text: string
  amount: number
}
const transactions = ref<Transaction[]>([])
const handleSubmit = (mydata: { text: string; amount: number }) => {
  transactions.value.push({
    id: generateUniqueId(),
    text: mydata.text,
    amount: mydata.amount,
  })
  SaveStorage(transactions.value, mydata.amount)
}
// * Save to LocalStorage
function SaveStorage(product: object, CurrentSallary?: number): void {
  sessionStorage.setItem('Transaction', JSON.stringify(product))
  const AddSalary = ref<string | null | number>(sessionStorage.getItem('AddSalary'))
  if (CurrentSallary && AddSalary.value != null) {
    AddSalary.value = +AddSalary.value - CurrentSallary
    sessionStorage.setItem('AddSalary', String(AddSalary.value))
  }
  return
}
//
function refreshCheckLocal(): void {
  const data = sessionStorage.getItem('Transaction')
  if (!data) return
  transactions.value = JSON.parse(data)
  return
}

// Generate Unique ID
const generateUniqueId = (): number => Math.floor(Math.random() * 1_000_000)

// ** Delete Transcation
const handleDelete = (id: number): void => {
  //  * Filter My Array;
  transactions.value = transactions.value.filter((trans) => trans.id != id)
  // * Call Function SaveStorage  To sent to it New Array After Filter;
  SaveStorage(transactions.value)
  //Quit
  return
}
//* My Hook
onMounted(() => {
  // * In Refresh Call This function
  refreshCheckLocal()
})
</script>
