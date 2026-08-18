<script setup lang="ts">
    import { useTaskStore } from '@/stores/taskStore';
    import type { User } from '@/types/userType';
    import { computed, ref } from 'vue';
    import SinaProf from '@/assets/Icons/avatar-svgrepo-com-Sina.svg';
    import LiamProf from '@/assets/Icons/avatar-svgrepo-com-Liam.svg';
    import SophieProf from '@/assets/Icons/avatar-svgrepo-com-Sophie.svg';
    import LucasProf from '@/assets/Icons/avatar-svgrepo-com-Lucas.svg';
    import EmmaProf from '@/assets/Icons/avatar-svgrepo-com-Emma.svg';

    const taskStore = useTaskStore();

    const users = ref<User[]>([
        {id: 1, name: "Sina Barzegar", email: "3inabrzgr@gmail.com", role: "admin", profUrl: SinaProf},
        {id: 3, name: "Zahra Hosseini", email: "mullersophie005@outlook.com", role: "user", profUrl: SophieProf},
        {id: 2, name: "Sepehrad Ahmadi", email: "itsliamandersen@yahoo.com", role: "admin", profUrl: LiamProf},
        {id: 5, name: "Selina Naderi", email: "emma.rossi@gmail.com", role: "user", profUrl: EmmaProf},
        {id: 4, name: "Hamed Alipoor", email: "lucas2001dup@mail.com", role: "guest", profUrl: LucasProf},
    ])

    const teamData = computed(() => {
        return users.value.map((user, index) => ({
            user,
            task: taskStore.tasks[index] ?? null
        }))
    })

</script>



<template>
    <section class="bg-white rounded-2xl p-5 shadow-xl">
        <div class="flex justify-between items-center">
            <h1 class="text-xl lg:text-2xl font-vazir font-bold text-primaryText">همکاری تیمی</h1>
            <button class="text-sm md:text-lg font-vazir border-2 border-lightGreen rounded-full py-1 px-4 md:px-5 button-hover-bgGreen">مشاهده بیشتر</button>
        </div>
        <div class="pt-6 flex items-center justify-between" v-for="item in teamData" :key="item.user.id">
                <div class="flex items-center gap-4">
                    <div>
                        <img class="w-16" :src="item.user.profUrl" alt="uesr image">
                    </div>
                    <div>
                        <h3 class="font-interMedium md:text-lg">{{ item.user.name }}</h3>
                        <div class="flex flex-row items-center gap-0">
                            <p class="text-gray-600 text-[13px] md:text-base text-nowrap flex">درحال انجام &nbsp; <span class="block md:hidden">:</span></p>
                            <p class="font-vazir text-sm md:text-base">{{ item.task?.title }}</p>
                        </div>
                    </div>
                </div>
                <p :class="{
                    'text-green-600 bg-green-50 border-green-300': item.task?.completed === true,
                    'text-red-600 bg-red-50 border-red-300': item.task?.completed === false,
                }" class="px-4 rounded-lg border hidden md:block">
                    {{ item.task?.completed ? 'انجام شده' : 'در حال انجام' }}
                </p>
        </div>
    </section>
</template>