<script setup lang="ts">

    import Header from '@/components/Header.vue';
    import Sidebar from '@/components/Sidebar.vue';
    import TaskChart from '@/components/TaskChart.vue';
    import TaskList from '@/components/TaskList.vue';
    import TasksCount from '@/components/TasksCount.vue';
    import TeamCollaboration from '@/components/TeamCollaboration.vue';
    import router from '../router';
    import { onMounted, ref } from 'vue';
    import AddTaskModal from '@/components/AddTaskModal.vue';


    onMounted(()=>{
        if(!localStorage.getItem('user')){
            router.push('/Signup');
        }
    })

    const toggle = ref(false);
</script>



<template>
    <div class="min-h-screen lg:flex justify-center p-4 gap-3 overflow-x-hidden">

        <section class="lg:order-2 w-[100%] flex flex-col gap-3">
            <header class="py-5 lg:py-7 bg-sectionGray rounded-3xl">
                <Header class=""></Header>
            </header>

            <main class="bg-sectionGray rounded-3xl p-5 h-[100%]">
                <div class="flex flex-col md:flex-row md:justify-between items-center">
                    <div class="space-y-1 lg:space-y-3">
                        <h1 class="text-primaryText text-[33px] lg:text-[36px] xl:text-[40px] text-center md:text-start font-vazir font-bold">داشبورد</h1>
                        <p class="text-lightGreen text-sm md:text-base xl:text-lg">تسک‌های خود را سازماندهی، پیگیری و تکمیل کنید.</p>
                    </div>
                    <div class="flex items-center gap-7 md:gap-4 mt-7 md:m-0">
                        <button @click="toggle = !toggle" class="w-32 md:w-36 lg:w-40 xl:w-44 h-10 lg:h-12 xl:h-14 text-sm lg:text-lg bg-gradient-to-b from-darkGreen to-lightGreen text-white rounded-full font-vazir lg:button-hover-inScale">افزودن تسک</button>
                        <button class="w-32 lg:w-36 xl:w-40 h-10 lg:h-12 xl:h-14 text-sm lg:text-lg bg-white text-lightGreen border-2 border-lightGreen rounded-full font-vazir lg:button-hover-bgGreen">وارد کردن داده‌ها</button>
                    </div>
                </div>

                <AddTaskModal mode="add" @close="toggle = false" :class="toggle ? 'opacity-100 transition-all duration-700' : 'invisible opacity-0 transition-all duration-700'"></AddTaskModal>

                <div class="mt-7">
                    <TasksCount></TasksCount>
                </div>

                <div class="flex flex-col gap-7 xl:flex-row justify-between mt-7">
                    <div class="xl:w-[40%] flex flex-col gap-7">
                        <TaskChart class=""></TaskChart>
                        <TeamCollaboration class=""></TeamCollaboration>
                    </div>
                    <div class="xl:w-[58%]">
                        <TaskList></TaskList>
                    </div>
                </div>

            </main>

        </section>

        <section class="xl:order-1 w-[16%] hidden lg:block lg:w-[25%] xl:w-[16%]">
            <Sidebar class=""></Sidebar>
        </section>

    </div>
</template>