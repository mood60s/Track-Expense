<template>
  <v-container fluid>
    <v-container>
      <div class="instructions">
        <h3 class="text-center">Please Write Any Password And id to Access Your Home Page</h3>
      </div>
      <v-row class="justify-center">
        <v-col cols="12">
          <div class="login">
            <form action="" @submit.prevent="gotoHome">
              <div class="user-name">
                <input
                  required
                  id="username"
                  type="text"
                  label="Enter Any UserName"
                  class="my-input"
                  v-model="login.userLogin.userName"
                />
                <label for="username">Enter Any UserName</label>
              </div>
              <div class="password">
                <input
                  required
                  id="password"
                  type="password"
                  class="my-input"
                  v-model="login.userLogin.password"
                />
                <label for="password">Enter Any Password</label>
              </div>
              <div class="gender">
                <v-radio-group v-model="gender">
                  <v-radio label="Male" value="Male" required></v-radio>
                  <v-radio label="Female" value="Female" required></v-radio>
                </v-radio-group>
              </div>
              <div class="submit">
                <input type="submit" value="Submit" />
              </div>
            </form>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-container>
</template>

<script lang="ts" setup>
// Import bulit in functions
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const myRouter = useRouter()
import { loginInfo } from '@/stores/informationUser'
const login = loginInfo()
const gender = ref('')
const gotoHome = () => {
  sessionStorage.setItem('name', login.getName)
  sessionStorage.setItem('gender', gender.value)
  myRouter.replace({ name: 'home' })
}
</script>
