<script setup lang="ts">

    import { useTaskStore } from '@/stores/taskStore';

    const taskStore = useTaskStore();
    
    
</script>


<template>
    <section class="grid gap-5 md:grid-cols-2 xl:flex justify-center lg:gap-10">
        <div class="xl:w-[23%] h-44 px-5 space-y-5 bg-gradient-to-b from-darkGreen to-lightGreen text-white rounded-2xl button-hover-outScale shadow-lg">
            <div class="task-count-head">
                <h3 class="">همه تسک‌ها</h3>
                <button>
                    <img class="border-none" src="../assets/Icons/arrow-up-right-svgrepo-com.svg" alt="show total tasks">
                </button>
            </div>
            <div class="lg:h-[50%]">
                <p class="text-5xl w-fit drop-shadow-[0_0_12px_yellow]">{{ taskStore.tasks.length }}</p>
            </div>
        </div>

        <div class="task-count xl:w-[23%] button-hover-outScale shadow-lg">
            <div class="task-count-head">
                <h3 class="text-primaryText">تسک‌های انجام شده</h3>
                <button>
                    <img class="" src="../assets/Icons/arrow-up-right-svgrepo-com.svg" alt="show total tasks">
                </button>
            </div>
            <div class="h-[50%]">
                <p class="task-count-value">{{ taskStore.getTaskStatus.doneTasks.length }}</p>
            </div>
        </div>


        <div class="task-count xl:w-[23%] button-hover-outScale shadow-lg">
            <div class="task-count-head">
                <h3 class="text-primaryText">تسک‌های در انتظار</h3>
                <button>
                    <img class="" src="../assets/Icons/arrow-up-right-svgrepo-com.svg" alt="show total tasls">
                </button>            
            </div>
            <div class="h-[50%]">
                <p class="task-count-value">{{ taskStore.getTaskStatus.pendingTasks.length }}</p>
            </div>
        </div>
    </section>
</template>