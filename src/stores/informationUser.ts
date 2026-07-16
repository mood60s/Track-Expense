import { defineStore } from 'pinia'

export const loginInfo = defineStore('loginInfo', {
  state: () => ({
    userLogin: {
      userName: sessionStorage.getItem('name') || '',
      password: '',
      salary:  sessionStorage.getItem('salary') ||0,
    },
  }),
  getters: {
    getName: (state) => state.userLogin.userName,
  },
})
