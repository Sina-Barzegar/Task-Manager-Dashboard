import type { UserSignupType } from "@/types/userType";
import { defineStore } from "pinia";
import { ref } from "vue";


export const useAuthStore = defineStore('auth', ()=>{
    const user = ref<UserSignupType | null>(null);
    const token = ref<string | null>(null);
    const isAuthenticated = ref<boolean>(false);
    const loading = ref<boolean>(false);
    const error = ref<string | null>(null);

    function signup(payload: {email: string, password: string, name?:string}){
        loading.value = true
        error.value = null

        try{
            localStorage.setItem('user', JSON.stringify({
                name: payload.name,
                email: payload.email,
                password: payload.password,
                token: "FAKE_JWT_" + Math.random().toString(36).substring(2)
            }))
            user.value = {
                id: Math.random(),
                email: payload.email,
                name: payload.name ?? "کاربر جدید"
            }
            isAuthenticated.value = true
        }
        catch{
            error.value = 'خطایی رخ داده است'
        }
        finally{
            loading.value = false
        }
    }

    function login(payload: {email: string, password: string}){
        loading.value = true
        error.value = null
    }

    function loadUser() {
        const savedUser = JSON.parse(localStorage.getItem('user') || '{}')
        if(savedUser.email){
            user.value = {
                email: savedUser.email,
                name: savedUser.name ?? 'کاربر جدید'
            }
            token.value = savedUser.token
            isAuthenticated.value = true
        }
    }

    function logout() {
        localStorage.removeItem('user');
        user.value = null;
        token.value = null;
        isAuthenticated.value = false;
    }

    return { user,token, isAuthenticated, loading, error, signup, login, loadUser, logout}
})