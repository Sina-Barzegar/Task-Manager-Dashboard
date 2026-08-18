<script setup>
  import { useTaskStore } from '@/stores/taskStore';
  import { ref, watch } from 'vue';

  const priority = ref(); // برای اینپوت اولویت در فرم
  const status = ref(); // برای اینپوت وضعیت در فرم
  const taskName = ref('')
  
  const emit = defineEmits(['close'])
  const taskStore = useTaskStore();

  const props = defineProps({
    mode: {
      type: String,
      default: 'add',
    },
    task: {
      type: Object,
      default: null
    }
  })

  watch(()=> props.task, (newTask) => {
    if(props.mode === 'edit' && newTask) {
      taskName.value = newTask.title
      priority.value = newTask.priority
      status.value = newTask.completed
    }
  }, {immediate: true})

  function handleSubmit(){
    if(props.mode === 'add') {
      taskStore.addTask(taskName.value, priority.value, status.value)
      taskName.value = ''
      priority.value = ''
      status.value = ''
    }
    else{
      taskStore.updateTask(props.task.userId, taskName.value, priority.value, status.value)
    }

    emit('close')
  }

</script>



<template>
  <div class="bg-black/50 fixed inset-0 z-50 flex justify-center items-center">
    <div class="bg-white relative rounded-xl p-9 w-[85%] md:w-[65%] lg:w-[50%] xl:w-[40%] 2xl:w-[35%]">
      <img @click="emit('close')" src="../assets/Icons/close-circle-svgrepo-com.svg" alt="close modal icon"
      class="w-7 md:w-8 absolute top-3 left-3 cursor-pointer lg:button-hover-scale">
      <h1 class="text-center text-[27px] font-bold text-lightGreen">{{ props.mode === 'edit' ? 'ویرایش تسک' : 'افزودن تسک' }}</h1>

      <form @submit.prevent="handleSubmit" class="mt-10 flex flex-col gap-8 lg:gap-12 xl:gap-14 2xl:gap-16">

        <label for="taskName" class="flex flex-col gap-2 xl:gap-3 md:text-lg xl:text-xl text-lightGreen font-bold">
          نام تسک<input v-model="taskName" class="text-primaryText font-normal md:text-base xl:text-lg rounded-md px-5 py-2 border border-lightGreen outline-none" id="taskName" type="text" placeholder="مثال: بررسی ایمیل های امروز">
        </label>

        <div class="flex flex-col gap-2 xl:gap-3">
          <label class="md:text-lg xl:text-xl text-lightGreen font-bold">اولویت تسک</label>
          <span class="flex gap-5">
            <button @click="priority = item" type="button" v-for="item in ['high', 'medium', 'low']" :key="item"
            class="border rounded-md px-5 py-1 text-sm md:text-base xl:text-lg"
            :class="priority === item ? 'bg-darkGreen text-white transition duration-500' : 'bg-white border-lightGreen button-hover-bgGreen transition duration-500'">
              {{ item === 'high' ? 'بالا' : item === 'medium' ? 'متوسط' : 'پایین' }}
            </button>
          </span>
        </div>
        
        <div class="flex flex-col gap-2 xl:gap-3">
          <label class="md:text-lg xl:text-xl text-lightGreen font-bold">وضعیت تسک</label>
          <span class="flex gap-5">
            <button @click="status = item" type="button" v-for="item in [false, true]" :key="item"
            class="border rounded-md px-5 py-1 text-sm md:text-base xl:text-lg"
            :class="status === item ? 'bg-darkGreen text-white transition duration-500' : 'bg-white border-lightGreen button-hover-bgGreen transition duration-500'">
              {{ item === false ? 'در صف انجام' : 'انجام شده' }}
            </button>
          </span>
        </div>

        <button type="submit" class="bg-gradient-to-b from-darkGreen to-lightGreen lg:button-hover-scale text-white md:text-lg xl:text-xl px-10 xl:px-14 py-2 xl:py-3 rounded-full flex m-auto mt-5 button-hover-inScale">
          {{ props.mode === 'edit' ? 'ویرایش' : 'افزودن' }}
        </button>

      </form>
    </div>
  </div>
</template>