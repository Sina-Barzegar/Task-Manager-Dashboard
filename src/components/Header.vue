<script setup lang="ts">

    import { onMounted, ref } from 'vue';
    import MobileMenu from './MobileMenu.vue';
    import { useAuthStore } from '@/stores/authStore.ts';

    const toggle = ref(false)

    const authStore = useAuthStore();

    onMounted(() => {
        authStore.loadUser();
    })
    
</script>


<template>
    <header class="h-full flex flex-col lg:flex-row justify-between items-center px-5 xl:px-20">
        
        <!-- دیو پایین فقط یک دیو برای بستن منو هست ، برای اینکه وقتی منو باز بود ، کاربر هرجایی بیرون از منو کلیک کرد منو بسته بشه -->
        <div v-if="toggle" @click="toggle = false" class="fixed inset-0 z-0 lg:hidden"></div>
        <MobileMenu class="absolute bg-white top-0 right-0 lg:hidden" 
        :class="toggle ? 'flex transition-all duration-700 opacity-100' : 'translate-x-72 transition-all duration-700 opacity-0'"></MobileMenu>

        <section class="bg-white w-[90%] lg:w-[50%] xl:w-[40%] mt-7 lg:m-0 py-2 px-5 rounded-full order-2 lg:order-1">
            <div class="flex gap-2">
                <button><img class="w-6 lg:w-7 xl:w-8" src="../assets/Icons/search-svgrepo-com.svg" alt="search task"></button>
                <input class="w-[90%] text-lg lg:text-lg xl:text-xl px-2 outline-none lg:placeholder:text-lg focus:border-b-2 focus:border-b-[#279461] transition duration-500" type="search" placeholder="جستجوی تودوها">
            </div>
        </section>
    

        <section class="flex justify-between w-[88%] lg:w-fit lg:gap-5 items-center order-1 lg:order-2">
            <h1 class="block lg:hidden h-full font-interBold text-3xl bg-gradient-to-r from-[#35bc7d] to-[#11422b] bg-clip-text text-transparent">SIWEBNA</h1>
            <div class="flex items-center gap-5 md:gap-7 lg:gap-0">
                <button>
                    <img class="w-8 lg:w-9" src="../assets/Icons/bell-alt-svgrepo-com.svg" alt="notification bell">
                </button>
                <button @click="toggle = !toggle"><img class="w-6 block lg:hidden" src="../assets/Icons/Hamburger-Menu-70px.svg" alt="menu"></button>
            </div>


            <div class="hidden lg:flex gap-2 items-center">
                <img class="lg:w-[55px] xl:w-[60px]" src="../assets/Icons/avatar-svgrepo-com-Sina.svg" alt="user avatar">
                <span>
                    <h2 class="text-primaryText font-vazir font-bold">{{ authStore.user?.name }}</h2>
                    <p class="text-secondaryText">{{ authStore.user?.email }}</p>
                </span>
            </div>
        </section>

    </header>
</template>