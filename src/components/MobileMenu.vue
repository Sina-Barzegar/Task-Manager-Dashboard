<!-- این کامپوننت ایمپورت شده در کامپوننت هدر -->


<script setup lang="ts">

    import { useAuthStore } from '@/stores/authStore.ts';
    import Navbar from './Navbar.vue';
    const authStore = useAuthStore();

</script>



<template>
    <menu class="flex flex-col z-10 min-h-screen rounded-lg shadow-2xl w-4/6 md:w-1/2">
        <div class="flex gap-2 items-center p-5 md:px-7">
            <img class="w-[55px] md:w-[60px]" src="../assets/Icons/avatar-svgrepo-com-Sina.svg" alt="user avatar">
            <span>
                <h2 class="font-interBold md:text-lg">{{ authStore.user?.name }}</h2>
                <p class="text-secondaryText text-sm md:text-base">{{ authStore.user?.email }}</p>
            </span>
        </div>

        <transition>
            <Navbar class=""></Navbar>
        </transition>
    </menu>
</template>