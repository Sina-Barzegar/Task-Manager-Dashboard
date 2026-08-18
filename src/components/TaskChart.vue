<script setup lang="ts">

    import { Chart as ChartJS , ArcElement, Tooltip, Legend, type ChartOptions } from 'chart.js'
    import { useTaskStore } from '@/stores/taskStore';
    import { Doughnut } from 'vue-chartjs';
    import { computed, ref } from 'vue';
    
    const taskStore = useTaskStore()

    ChartJS.register(ArcElement, Tooltip, Legend)

    const chartData = computed(() => ({
        labels: ["انجام شده", "در انتظار انجام"],
        datasets: [
            {
                data: [
                    taskStore.getTaskStatus.doneTasks.length,
                    taskStore.getTaskStatus.pendingTasks.length,
                ],
                backgroundColor: ['#207950', '#144a31']
            }
        ]
    }))

    const option = ref<ChartOptions<'doughnut'>>({
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    font: { size: 15, family: 'vazir' },
                    boxWidth: 22,
                    boxHeight: 16,
                },
            }
        }
    })

</script>



<template>
    <section class="bg-white rounded-2xl shadow-xl">
        <div class="">
            <h1 class="p-5 text-xl lg:text-2xl font-vazir font-bold text-primaryText">وضعیت تسک‌ها</h1>
        </div>
        <div class="py-3">
            <Doughnut :data="chartData" :options="option" class="w-[250px] md:w-[280px] xl:w-[370px] 2xl:w-[430px]"></Doughnut>
        </div>
    </section>
</template>