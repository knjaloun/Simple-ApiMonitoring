<script setup lang="ts">

import LoginForm from "~/components/forms/LoginForm.vue";
import AuthDesktopIntro from "~/components/AuthDesktopIntro.vue";
</script>

<template>
  <div class="w-full h-screen flex">
    <div class="w-1/2 h-full flex flex-col bg-[#0b1f2a]">
      <section class="w-full h-20  flex items-center">
        <img src="/Images/Logo.png" alt="Logo" class="h-[60%] ml-4"/>
      </section>
      <AuthDesktopIntro />
    </div>

    <div class="w-1/2 h-full overflow-y-auto bg-[#f6f8f9] flex justify-center items-center">
      <div class="w-[80%] h-[70%] ">
        <section class="w-full h-30  mt-10  flex flex-col items-center ">
          <div class="h-full">
            <h1 class="text-[1.7rem]"><strong>Create your Account</strong></h1>
            <p class="text-gray-700">Start Monitoring your api</p>
          </div>
        </section>

        <section class="w-full min-h-40">
          <LoginForm />
        </section>
        <section class="w-full h-10  flex justify-center items-start ">
          <div class="h-6 w-80  flex justify-center items-center">
            <p class="text-gray-700">No Account yet?<NuxtLink to="/sign-up" class="text-[#0f766e] font-semibold ml-3">Sign up</NuxtLink></p>
          </div>
        </section>

      </div>
    </div>
  </div>
</template>

<style scoped>

</style>