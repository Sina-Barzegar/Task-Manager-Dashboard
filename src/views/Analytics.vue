<script setup lang="ts">
  import Header from '@/components/Header.vue';
  import Sidebar from '@/components/Sidebar.vue';


</script>


<template>

  <div class="min-h-screen lg:flex justify-center p-4 gap-3 overflow-x-hidden">
    <section class="lg:order-2 w-[100%] flex flex-col gap-3">
      <header class="py-5 lg:py-7 bg-sectionGray rounded-3xl">
        <Header class=""></Header>
      </header>

      <main class="bg-sectionGray rounded-3xl p-5 h-[100%]">
        <!-- nothing yet -->
      </main>
    </section>
    <section class="xl:order-1 w-[16%] hidden lg:block lg:w-[25%] xl:w-[16%]">
      <Sidebar class=""></Sidebar>
    </section>
  </div>

</template>