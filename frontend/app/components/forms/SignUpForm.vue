<script setup lang="ts">

</script>

<template>
  <div class="h-full w-full">
    <UForm class="h-full w-full">
      <UFormField label="Email" name="email" class="mx-auto w-[90%] max-w-100">
        <UInput type="email" placeholder="johnDoe@example.com" class="w-full"
                :ui="{ base: 'h-10 text-lg pl-3 border border-[#c6d1d6] rounded-[10px] focus:outline-none' }"/>
      </UFormField>

      <UFormField label="Password" name="password" class="mt-5 mx-auto w-[90%] max-w-100">
        <UInput type="password" placeholder="password" class="w-full"
                :ui="{ base: 'h-10 text-lg pl-3 border border-[#c6d1d6] rounded-[10px] focus:outline-none' }"/>
      </UFormField>
    </UForm>
    <div class="w-full h-20 mt-5 flex justify-center items-center">
      <UButton :loading="false" type="submit"
               class="flex justify-center items-center bg-[#0f766e] hover:bg-[#115e59] text-white w-[70%] max-w-80 gap-4 btn-font rounded-xl h-12 hover:cursor-pointer"
               :ui="{ leadingIcon: 'animate-spin' }">
        Create Account
      </UButton>
    </div>


  </div>
</template>

<style scoped>
 .btn-font {
   font-family: 'Rufina', sans-serif;
 }

</style>