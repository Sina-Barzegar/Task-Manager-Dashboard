<script setup lang="ts">
    import { useAuthStore } from '@/stores/authStore';
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';


    const router = useRouter();
    const authStore = useAuthStore();
    
    const userName = ref('');
    const email = ref('');
    const password = ref('');
    const confirmedPassword = ref('');

    const emailError = ref('');
    const passError = ref('');
    const confirmedPassError = ref('');


    
    function signup(){

        emailError.value = ''
        passError.value = ''
        confirmedPassError.value = ''

        if(password.value.length < 8){
            passError.value = "password is not valid"
        }

        if(!email.value.includes('@')){
            emailError.value = "email is not valid"
        }
        
        if(password.value !== confirmedPassword.value){
            confirmedPassError.value = "password is not match"
        }

        if(!emailError.value && !passError.value && !confirmedPassError.value){
            
            alert("your account is registred");
            authStore.signup({email: email.value, password: password.value, name: userName.value})
            router.push('/Login')
        }
    }


</script>


<template>
    <section class="bg-sectionGray min-h-screen w-[100%] flex">
        <form class="bg-white flex flex-col items-center m-auto rounded-3xl shadow-lg
        py-5 xl:py-12 w-[80%] lg:w-[45%] xl:w-[30%]">

            <div>
                <h1 class="h-full font-interBold text-3xl lg:text-4xl xl:text-[43px]
                bg-gradient-to-r from-[#35bc7d] to-[#11422b] bg-clip-text text-transparent">SIWEBNA</h1>
            </div>

            <div class="mt-12 lg:mt-16 xl:mt-20 flex flex-col gap-8 w-[80%] lg:w-[75%] xl:w-[70%]">
                <div class="xl:space-y-2">
                    <h2 class="text-xl lg:text-2xl xl:text-[27px] font-vazir font-bold">ایجاد حساب</h2>
                    <p class="text-lg font-vazir">قبلا ثبت نام کرده‌اید؟ <router-link to="/Login" class="text-lightGreen font-vazir">ورود</router-link></p>
                </div>

                <div class="flex flex-col gap-3 lg:gap-4 xl:gap-6">
                    <input v-model="userName" type="text" placeholder="نام کاربری" class="bg-sectionGray lg:text-lg xl:text-xl font-vazir h-12 xl:h-14 px-5 rounded-xl outline-none focus:bg-lightGreen focus:text-white transition duration-300">
                    <div>
                        <input v-model="email" type="email" placeholder="ایمیل" class="w-full bg-sectionGray lg:text-lg xl:text-xl font-vazir h-12 xl:h-14 px-5 rounded-xl outline-none focus:bg-lightGreen focus:text-white transition duration-300">
                        <p class="pt-1 lg:px-5 text-[14px] lg:text-[15px] xl:text-[17px] text-red-600 font-interMedium">{{ emailError }}</p>
                    </div>
                    <div>
                        <input v-model="password" type="password" placeholder="رمز عبور" class="w-full bg-sectionGray lg:text-lg xl:text-xl font-vazir h-12 xl:h-14 px-5 rounded-xl outline-none focus:bg-lightGreen focus:text-white transition duration-300">
                        <p class="pt-1 lg:px-5 text-[14px] lg:text-[15px] xl:text-[17px] font-vazir text-lightGreen">رمز عبور باید حداقل 8 کاراکتر باشد.</p>
                        <p class="pt-1 lg:px-5 text-[14px] lg:text-[15px] xl:text-[17px] text-red-600 font-interMedium">{{ passError }}</p>
                    </div>
                    <div>
                        <input v-model="confirmedPassword" type="password" placeholder="تکرار رمز عبور" class="w-full bg-sectionGray lg:text-lg xl:text-xl font-vazir h-12 xl:h-14 px-5 rounded-xl outline-none focus:bg-lightGreen focus:text-white transition duration-300">
                        <p class="pt-1 lg:px-5 text-[14px] lg:text-[15px] xl:text-[17px] text-red-600 font-interMedium">{{ confirmedPassError }}</p>
                    </div>
                </div>

                <div class="flex flex-col gap-3 lg:mt-4">
                    <button @click.prevent="signup" class="w-full h-14 xl:h-16 lg:text-lg xl:text-xl rounded-xl bg-gradient-to-b from-darkGreen to-lightGreen text-white font-vazir transition-all duration-500 hover:text-[#269461]">ایجاد حساب</button>
                    <button class="h-14 xl:h-16 flex items-center justify-center lg:text-lg xl:text-xl border-2 border-lightGreen rounded-xl text-darkGreen font-vazir hover:text-lightGreen hover:bg-sectionGray transition duration-500">
                        <img class="w-9 lg:w-10 xl:w-11" src="../assets/Icons/google-icon.jpg" alt="google sign up">
                        <p>ورود با گوگل</p>
                    </button>
                </div>
            </div>

        </form>
    </section>
</template>