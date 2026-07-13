<script setup lang="ts">
    import router from '@/router';
    import { useAuthStore } from '@/stores/authStore';

    const authStore = useAuthStore();

    function handleLogout(){
        authStore.logout();
        router.push('/SignUp');
    }

</script>



<template>
    <nav class="space-y-20 lg:space-y-20 py-5 md:py-9 px-8 md:px-14 lg:p-0">

        <section class="flex flex-col gap-5 p-2 lg:pt-5">

            <h1 class="text-gray-700 font-vazir text-[15px] md:text-[16px] lg:text-[17px] lg:px-8">منو</h1>

            <router-link class="nav-link hover:nav-link-hover" to="/">
                <img class="w-6" src="../assets/Icons/dashboard-svgrepo-com.svg" alt="dashboard page icon">
                <p class="text-[18px] md:text-[21px]">داشبورد</p>
            </router-link>

            <router-link class="nav-link hover:nav-link-hover" to="/Tasks">
                <img class="w-6" src="../assets/Icons/tasks-app-svgrepo-com.svg" alt="tasks page icon">
                <p class="text-[18px] md:text-[21px]">تودوها</p>
            </router-link>

            <router-link class="nav-link hover:nav-link-hover" to="/Analytics">
                <img class="w-6" src="../assets/Icons/analytics-svgrepo-com.svg" alt="analitycs page icon">
                <p class="text-[18px] md:text-[21px]">تحلیل عملکرد</p>
            </router-link>

            <router-link class="nav-link hover:nav-link-hover" to="/Users">
                <img class="w-6" src="../assets/Icons/users-group-svgrepo-com.svg" alt="users page iconl">
                <p class="text-[18px] md:text-[21px]">کاربران</p>
            </router-link>
 
        </section>

        <section class="flex flex-col gap-5 p-2 lg:pt-5">

            <h1 class="text-gray-700 font-vazir text-[15px] md:text-[16px] lg:text-[17px] lg:px-8">عمومی</h1>

            <router-link class="nav-link hover:nav-link-hover" to="/Setting">
                <img class="w-6" src="../assets/Icons/setting-svgrepo-com.svg" alt="setting page icon">
                <p class="text-[18px] md:text-[21px]">تنظیمات</p>
            </router-link>

            <router-link class="nav-link hover:nav-link-hover" to="/Help">
                <img class="w-6" src="../assets/Icons/help-svgrepo-com.svg" alt="help page icon">
                <p class="text-[18px] md:text-[21px]">راهنمایی</p>
            </router-link>

            <button class="nav-link hover:nav-link-hover">
                <img class="w-6" src="../assets/Icons/log-out-outlined-svgrepo-com.svg" alt="logout page icon">
                <p class="text-[18px] md:text-[21px]">خروج</p>
            </button>

        </section>

    </nav>
</template>