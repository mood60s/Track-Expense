<template>
  <v-app-bar elevation="4">
    <v-app-bar-nav-icon variant="tonal" @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
    <v-toolbar-title>Manage:Profile</v-toolbar-title>
  </v-app-bar>
  <v-navigation-drawer location="left" v-model="drawer">
    <v-card elevation="4" class="text-center pt-6">
      <v-card-item>
        <v-avatar
          :image="`https://randomuser.me/api/portraits/${gender === 'Male' ? 'men' : 'women'}/${customNum}.jpg`"
          size="80"
        ></v-avatar>
      </v-card-item>
      <v-card-item>
        <v-card-text>
          <welcomeUser />
        </v-card-text>
      </v-card-item>
      <v-card-item>
        <v-card-title>
          <MyBalance />
        </v-card-title>
      </v-card-item>
    </v-card>
  </v-navigation-drawer>
</template>
<script lang="ts" setup>
import welcomeUser from '@/components/WelcomeUser.vue'
import MyBalance from '@/components/MyBalance.vue'
import { ref } from 'vue'
const gender = sessionStorage.getItem('gender')
// * Generate Custom Number from 0-99
const customNum = Math.floor(Math.random() * 99)
const drawer = ref(true)
</script>
