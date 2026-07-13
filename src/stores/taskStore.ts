import axiosInstance from '@/api/axios';
import type { Task } from '@/types/taskType'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useTaskStore = defineStore('tasksStore', ()=>{

  const tasks = ref<Task[]>([]);
  const taskStatus = ref<"true" | "false" | "All">("All")

  async function getTasks() {
    try {
      const res = await axiosInstance.get('/api/fake/todos');
      tasks.value = res.data.data
    }
    catch(error){
      alert('error fetching tasks');
    }
  }

  const getTaskStatus = computed(() => {
    let doneTasks = tasks.value.filter(t => t.completed === true);
    let pendingTasks = tasks.value.filter(t => t.completed === false);

    return { doneTasks, pendingTasks }
  })

  const computedTasks = computed(() => {
    let filteredTask = tasks.value.filter((t) => {
      switch (taskStatus.value) {
        case "All":
          return true
        case "true":
          return t.completed === true
        case "false":
          return t.completed === false
      }
    })
    return filteredTask
  })

  return { tasks, taskStatus, getTasks, getTaskStatus, computedTasks }
  
})
