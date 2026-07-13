import Analytics from "@/views/Analytics.vue";
import Dashboard from "@/views/Dashboard.vue";
import Help from "@/views/Help.vue";
import Tasks from "@/views/Tasks.vue";
import Logout from "@/views/Logout.vue";
import Setting from "@/views/Setting.vue";
import Users from "@/views/Users.vue";
import { createRouter, createWebHashHistory } from "vue-router";
import SignUp from "@/views/SignUp.vue";
import Login from "@/views/Login.vue";


const routes = [
  {path: '/', component: Dashboard},
  {path: '/Signup', component: SignUp},
  {path: '/Login', component: Login},
  {path: '/Tasks', component: Tasks},
  {path: '/Users', component: Users},
  {path: '/Analytics', component: Analytics},
  {path: '/Setting', component: Setting},
  {path: '/Help', component: Help},
  {path: '/Logout', component: Logout}


]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router