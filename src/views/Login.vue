<script setup lang="ts">

    import router from '@/router';
    import { useAuthStore } from '@/stores/authStore';
    import { ref } from 'vue';
    const authStore = useAuthStore();

    let email = ref('');
    let password = ref('');

    let nullError = ref('');
    let matchError = ref('');


    function loginHandle(){
        nullError.value = '';
        matchError.value = '';

        authStore.login({email: email.value, password: password.value});

        const savedUser = JSON.parse(localStorage.getItem('user') || '{}');
        authStore.token = savedUser.token


        if(!email.value || !password.value){
            nullError.value = " you haven't properly inserted information "
            authStore.error = nullError.value
        }
        if(email.value !== savedUser.email || password.value !== savedUser.password){
            matchError.value = " email or password is invalid "
            authStore.error = matchError.value
        }
        
        if(!authStore.error){
            router.push('/')
        }
    }

</script>


<template>
    <section class="bg-sectionGray min-h-screen w-[100%] flex">
        <form class="bg-white flex flex-col items-center m-auto rounded-3xl shadow-lg
        py-5 xl:py-12 w-[80%] md:w-[60%] lg:w-[45%] xl:w-[30%]">

            <div>
                <h1 class="h-full font-interBold text-3xl lg:text-4xl xl:text-[43px]
                bg-gradient-to-r from-[#35bc7d] to-[#11422b] bg-clip-text text-transparent">SIWEBNA</h1>
            </div>

            <div class="mt-12 lg:mt-16 xl:mt-20 flex flex-col gap-8 w-[80%] lg:w-[75%] xl:w-[70%]">
                <div class="space-y-1 xl:space-y-2">
                    <h2 class="text-[18px] lg:text-2xl xl:text-[27px] font-vazir font-bold">ورود به حساب</h2>
                    <p class="text-[14px] lg:text-lg font-vazir">هنوز ثبت نام نکرده‌اید؟ <router-link to="/" class="text-lightGreen font-vazir">ثبت نام</router-link></p>
                </div>

                <div class="flex flex-col gap-3 lg:gap-4 xl:gap-6">
                    <input v-model="email" type="email" placeholder="ایمیل" class="w-full bg-sectionGray lg:text-lg xl:text-xl font-vazir h-12 xl:h-14 px-5 rounded-xl outline-none focus:bg-lightGreen focus:text-white transition duration-300">
                    <div>
                        <input v-model="password" type="password" placeholder="رمز عبور" class="w-full bg-sectionGray lg:text-lg xl:text-xl font-vazir h-12 xl:h-14 px-5 rounded-xl outline-none focus:bg-lightGreen focus:text-white transition duration-300">
                        <p class="pt-1 lg:px-5 text-[14px] lg:text-[15px] xl:text-[17px] text-red-600 font-interMedium">{{ nullError }}</p>
                        <p class="pt-1 lg:px-5 text-[14px] lg:text-[15px] xl:text-[17px] text-red-600 font-interMedium">{{ matchError }}</p>
                    </div>
                    <div class="flex items-center gap-2 lg:gap-3">
                        <input class="w-4 h-4" id="remember" type="checkbox"><label class="text-sm lg:text-base font-vazir text-lightGreen" for="remember">مرا به خاطر بسپار</label>
                    </div>
                </div>

                <div class="flex flex-col gap-3 lg:mt-4">
                    <button @click.prevent="loginHandle" class="w-full h-12 xl:h-16 lg:text-lg xl:text-xl rounded-xl bg-gradient-to-b from-darkGreen to-lightGreen text-white font-vazir transition-all duration-500 hover:text-[#269461]">ورود</button>
                    <button class="h-12 xl:h-16 flex items-center justify-center lg:text-lg xl:text-xl border-2 border-lightGreen rounded-xl text-darkGreen font-vazir hover:text-lightGreen hover:bg-sectionGray transition duration-500">
                        <img class="w-9 lg:w-10 xl:w-11" src="../assets/Icons/google-icon.jpg" alt="google sign up">
                        <p>ورود با گوگل</p>
                    </button>
                </div>
            </div>

        </form>
    </section>
</template>