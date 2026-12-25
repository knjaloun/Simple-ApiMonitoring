<script setup lang="ts">
import SignUpForm from "~/components/forms/SignUpForm.vue";

</script>

<template>
  <div class="min-h-screen w-full bg-[#f6f8f9] flex flex-col items-center">
    <section class="w-full h-20 bg-[#0b1f2a] flex items-center">
      <img src="/Images/Logo.png" alt="Logo" class="h-[60%] ml-4"/>
    </section>
    <section class="w-full h-30  mt-10  flex flex-col items-center ">
      <div class="h-full">
        <h1 class="text-[1.7rem]"><strong>Create your Account</strong></h1>
        <p class="text-gray-700">Start Monitoring your api</p>
      </div>
    </section>

    <section class="w-full min-h-40">
      <SignUpForm/>
    </section>
    <section class="w-full h-10  flex justify-center items-start ">
      <div class="h-6 w-80  flex justify-center items-center">
        <p class="text-gray-700">already have an account?<NuxtLink to="/login" class="text-[#0f766e] font-semibold ml-3">Log in</NuxtLink></p>

      </div>
    </section>

  </div>
</template>
