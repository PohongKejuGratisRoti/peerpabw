<script setup>
import { ref } from "vue"
import router from "../router"

const username = ref("")
const password = ref("")
const errorMsg = ref("")

async function login() {
  try {
    const res = await fetch("http://192.168.0.107:3000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        username: username.value,
        password: password.value
      })
    })

    const data = await res.json()

    if (data.success) {
      localStorage.setItem("username", username.value)
      router.push("/dashboard")
    } else {
      errorMsg.value = data.message || "Invalid username or password"
    }
  } catch (err) {
    console.error(err)
    errorMsg.value = `Error: ${err.message}`

  }
}
</script>

<template>
  <div class="flex flex-col gap-4 max-w-sm mx-auto mt-20">
    <h1 class="text-2xl font-bold text-center">Login</h1>

    <input
      v-model="username"
      type="text"
      class="p-2 border rounded"
      placeholder="Username"
    />

    <input
      v-model="password"
      type="password"
      class="p-2 border rounded"
      placeholder="Password"
    />

    <button
      @click="login"
      class="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
    >
      Login
    </button>

    <p v-if="errorMsg" class="text-red-500 text-center">
      {{ errorMsg }}
    </p>
  </div>
</template>

<style scoped></style>
