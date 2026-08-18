<script setup lang="ts">

    import { useTaskStore } from '@/stores/taskStore';
    import { onMounted, ref } from 'vue';
    import AddTaskModal from './AddTaskModal.vue';
    import type { Task } from '@/types/taskType.ts';

    const taskStore = useTaskStore();

    const toggle = ref(false)

    const modalToggle = ref(false);

    const selectedTask = ref<Task | null>(null);

    function openEditModal(task: Task){
        selectedTask.value = task
        modalToggle.value = true
    }


    onMounted(()=>{
        taskStore.getTasks();
    })

</script>


<template>
    <section class="p-5 bg-white rounded-xl shadow-xl">
        <div class="flex justify-between items-center">
            <h1 class="text-xl lg:text-2xl font-vazir font-bold text-primaryText">لیست تسک‌ها</h1>
            <button @click="toggle = !toggle" class="flex items-center gap-3 text-sm md:text-lg font-vazir border-2 border-lightGreen rounded-full py-1 px-4 md:px-6 button-hover-bgGreen">
                <img class="w-5 md:w-7" src="../assets/Icons/filter-svgrepo-com.svg" alt="">
                فیلتر
            </button>
            <div :class="toggle ? 'visible opacity-100 transition-all duration-500' : 'invisible opacity-0 transition-all duration-500'" class="absolute left-[38%] md:left-[28%] lg:left-[20%] xl:left-[14%] 2xl:left-[11%]">
                <select v-model="taskStore.taskStatus" class="text-sm md:text-lg py-[2px] px-1 md:py-1 md:px-4 bg-lightGreen text-white border-2 border-black rounded-full">
                    <option value="All">همه</option>
                    <option value="true">انجام شده</option>
                    <option value="false">در صف انجام</option>
                </select>
            </div>
        </div>
        <p class="mt-2 relative top-3 text-[12px] text-red-600 block md:hidden">برای مشاهده کامل جدول ، افقی اسکرول کنید.</p>
        <div class="overflow-x-auto md:overflow-hidden border border-gray-400 rounded-t-xl mt-5">
            <table class="w-full bg-white text-nowrap">
                <tr class="bg-gray-200 border-b border-gray-500">
                    <th class="p-3 text-gray-600">نام تسک</th>
                    <th class="text-gray-600">وضعیت</th>
                    <th class="px-10 text-gray-600">اولویت</th>
                    <th class="text-gray-600"></th>
                    <th class="text-gray-600"></th>
                </tr>
                <tr class="group border-b last:border-0 border-gray-400 text-center" v-for="(task, index) in taskStore.computedTasks" :key="task.id"> <!-- وی فور در این تگ نوشته شده بود -->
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
                    
                    <td>
                        <div class="flex gap-4 justify-end w-12 lg:w-6">
                            <img @click="taskStore.removeTask(task.userId)" class="w-[15px] lg:w-[19px] cursor-pointer transition duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:hover:scale-125" src="../assets/Icons/delete-3-svgrepo-com.svg" alt="remove task">
                            <img @click="openEditModal(task)" class="w-[18px] lg:w-[23px] cursor-pointer transition duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:hover:scale-125" src="../assets/Icons/edit-pencil-01-svgrepo-com (1).svg" alt="remove task">
                        </div>
                    </td>
                </tr>
            </table>

            <AddTaskModal mode="edit" :task="selectedTask" @close="modalToggle = false" :class="modalToggle ? 'opacity-100 transition-all duration-700' : 'invisible opacity-0 transition-all duration-700'"></AddTaskModal>
        </div>

    </section>
</template>