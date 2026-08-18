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
        default:
          return true
      }
    })
    console.log(taskStatus.value); // تست کنم ببینم چی برمیگردونه هم بدون فیلتر هم بعد فیلتر تسک ها
    return filteredTask
  })


  function addTask(name: string, priority: string, status: boolean){
    const newTask: Task= {
      id: tasks.value.length+1,
      userId: tasks.value.length+1,
      title: name,
      completed: status,
      priority: priority
    }
    tasks.value.push(newTask);

    return newTask
  }

  function removeTask(id: number){
    tasks.value = tasks.value.filter(t => t.userId === id);
  }
  
  function updateTask(id: number, name: string, priority: string, status: boolean,){
      const task = tasks.value.find(t => t.userId === id)
      
      if (task) {
        task.title = name;
        task.priority = priority;
        task.completed = status;
      }
  }
  // در فانکشن های افزودن تسک و حذف تسک لیست تسک ها را در لوکال استوریج ذخیره نکردیم چون در اصل لیست تسک ها بعد از تغییر
  // باید در بک اند و دیتابیس ذخیره شود نه در لوکال استوریج ، بنابراین بعد از رفرش شدن صفحه ، وضعیت لیست تسک ها به وضعیت
  // قبل از تغییر و با همان داده های ای پی آی فیک برمیگردد

  return { tasks, taskStatus, getTasks, getTaskStatus, computedTasks, addTask, removeTask, updateTask }
  
})
