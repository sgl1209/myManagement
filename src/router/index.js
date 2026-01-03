import { createRouter, createWebHashHistory } from "vue-router";
import Main from '@/views/Main.vue'
import Home from '@/views/Home.vue'
import User from '@/views/User.vue'
import Login from '@/views/Login.vue'
import VirtualList from "../views/VirtualList.vue";

const routes = [
    {
        path:'/',
        name:'main',
        component: Main,
        redirect:'/home',
        children:[
            {
                path:'/home',
                name:'home',
                component: Home
            },
            {
                path:'/user',
                name:'user',
                component:User
            },
            {
                path:'/virtual-list',
                name:'virtual-list',
                component:VirtualList
            }
        ]
    },
    {
        path:'/login',
        name:'login',
        component: Login
    }
];

const router = createRouter({
    history: createWebHashHistory(),
    routes,
});

export default router