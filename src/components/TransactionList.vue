<template>
  <div class="table-list">
    <table>
      <thead>
        <tr>
          <th>Stuff</th>
          <th>Spend</th>
          <th>Remove</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="trans in props.transactions" :key="trans.id">
          <td>{{ trans.text }}</td>
          <td>${{ trans.amount }}</td>
          <td><v-btn @click="deleteTransaction(trans.id)">Delete</v-btn></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script setup lang="ts">
//with local declaration
const emit = defineEmits(['deleteTrans'])
const props = defineProps({
  transactions: {
    type: Object,
    required: true,
  },
})
const deleteTransaction = (id: number) => {
  emit('deleteTrans', id)
}
</script>
