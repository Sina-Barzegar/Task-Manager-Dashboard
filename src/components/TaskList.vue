<script setup lang="ts">

    import { useTaskStore } from '@/stores/taskStore';
    import { onMounted, ref } from 'vue';

    const taskStore = useTaskStore();

    const toggle = ref(false)


    onMounted(()=>{
        taskStore.getTasks();
    })

</script>


<template>
    <section class="p-5 bg-white rounded-xl">
        <div class="flex justify-between items-center">
            <h1 class="text-xl lg:text-2xl font-vazir font-bold text-primaryText">لیست تسک‌ها</h1>
            <button @click="toggle = !toggle" class="flex items-center gap-3 text-sm md:text-lg font-vazir border-2 border-lightGreen rounded-full py-1 px-4 md:px-6 button-hover-bgGreen">
                <img class="w-5 md:w-7" src="../assets/Icons/filter-svgrepo-com.svg" alt="">
                فیلتر
            </button>
            <div :class="toggle ? 'visible opacity-100 transition-all duration-500' : 'invisible opacity-0 transition-all duration-500'" class="absolute left-[42%] md:left-[28%] lg:left-[20%] xl:left-[11%]">
                <select v-model="taskStore.taskStatus" class="w-[130px] md:w-[170px] lg:w-[200px] h-9 md:h-10 md:text-lg px-4 bg-lightGreen text-white border-2 border-black rounded-full">
                    <option value="All">همه</option>
                    <option value="true">انجام شده</option>
                    <option value="false">در صف انجام</option>
                </select>
            </div>            
        </div>
        <p class="mt-2 relative top-3 text-[12px] text-red-600 block md:hidden">برای مشاهده کامل جدول ، افقی اسکرول کنید.</p>
        <div class="overflow-x-auto md:overflow-hidden border border-gray-400 rounded-t-xl mt-5">
            <table class="w-full bg-white text-nowrap">
                <tr class="bg-gray-200 border-b border-gray-500 ">
                    <th class="p-3 text-gray-600">نام تسک</th>
                    <th class="text-gray-600">وضعیت</th>
                    <th class="px-10 text-gray-600">اولویت</th>
                </tr>
                <tr class="border-b last:border-0 border-gray-400 text-center" v-for="task in taskStore.computedTasks" :key="task.userId"> <!-- وی فور در این تگ نوشته شده بود -->
                    <td class="p-3 font-vazir text-sm md:text-base text-primaryText">{{ task.title }}</td>

                    <td class="font-vazir text-sm md:text-base">
                        <p :class="task.completed === true ? 'text-green-500' : 'text-red-500'">{{ task.completed ? 'انجام شده' : 'در صف انجام' }}</p>
                    </td>

                    <td class="font-vazir text-sm md:text-base" :class="{
                        'text-red-500': task.priority === 'high',
                        'text-yellow-500': task.priority === 'medium',
                        'text-green-400': task.priority === 'low',
                    }">
                        {{ task.priority === 'high' ? 'بالا' : task.priority === 'medium' ? 'متوسط' : 'پایین' }}
                    </td>
                </tr>
            </table>
        </div>

    </section>
</template>