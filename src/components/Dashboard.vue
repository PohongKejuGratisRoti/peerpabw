<script setup>
import router from '../router'

async function logout() {
  try {
    const res = await fetch('http://192.168.0.107:3000/auth/logout', {
      method: 'POST',
      credentials: 'include'
    })

    const data = await res.json()
    if (data.success) {
      // clear frontend state
      localStorage.removeItem('username')
      // redirect to login page
      router.push('/login')
    } else {
      alert(data.message)
    }
  } catch (err) {
    console.error(err)
    alert('Server offline or error')
  }
}
</script>

<template>
  <div class="text-black hover:flex">tes</div>
  <div class="flex flex-col items-center mt-5">
    <h1 class="text-3xl font-bold">Dashboard</h1>

    <p class="mt-4 text-xl">
      Welcome, <span class="font-semibold">{{ username }}</span>!
    </p>
    <div class="flex flex-col gap-2.5">
      <router-link
        to="/pbl0203"
        class=" px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 w-[100vh] text-center">
        tugas pbl0203
    </router-link>
    <router-link
        to="/pbl0401"
        class=" px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 w-[100vh] text-center">
        tugas pbl0401
    </router-link>
    <router-link
        to="/pbl0402"
        class=" px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 w-[100vh] text-center">
        tugas pbl0402
    </router-link>
    </div>
    <button @click="logout" class="bg-red-500 text-white p-2 rounded hover:bg-red-600">
    Logout
  </button>
  </div>
</template>

<style scoped></style>
