<template>
    <div class="header">
        <div class="l-content">
            <el-button size="small" @click="HandleClick()">
                <component class="icons" is="menu"></component>
            </el-button>
            <el-breadcrumb separator="/" class="bread">
                <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            </el-breadcrumb>
        </div>
        <div class="r-content">
            <el-dropdown>
                <span class="el-dropdown-link">
                    <img :src="getImageUrl('user')" class="user">
                </span>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item>个人中心</el-dropdown-item>
                        <el-dropdown-item>退出</el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
    </div>
</template>
<script setup>
import {ref, computed} from 'vue'
import { useAllDataStore } from '../stores';
const store = useAllDataStore()

function HandleClick(){
  store.state.isCollapse = !store.state.isCollapse
}
const getImageUrl = (user) =>{
    // 基于base路径定义一个url对象（url, base）
    return new URL(`../assets/images/${user}.png`,import.meta.url).href
}
const list = ref([
  {
    path: '/home',
    name: 'home',
    label: '首页',
    icon: 'house',
    url: 'Home'
  },
  {
    path: '/mall',
    name: 'mall',
    label: '商品管理',
    icon: 'video-play',
    url: 'Mall'
  },
  {
    path: '/user',
    name: 'user',
    label: '用户管理',
    icon: 'user',
    url: 'User'
  },
  {
    path: '/other',
    name: 'other', // 补充缺失的 name 属性
    label: '其他',
    icon: 'location',
    url: 'Other', // 补充缺失的 url 属性（父级组件路径）
    children: [
      {
        path: '/page1',
        name: 'page1',
        label: '页面1', // 补充缺失的 label 属性
        icon: 'page', // 补充缺失的 icon 属性
        url: 'Other/Page1' // 补充缺失的 url 属性（子级组件路径）
      },
      {
        path: '/page2',
        name: 'page2',
        label: '页面2',
        icon: 'page',
        url: 'Other/Page2'
      }
    ]
  },
  {
    path: '/setting',
    name: 'setting',
    label: '设置中心',
    icon: 'setting',
    url: 'Setting',
    children: [
      {
        path: '/setting/profile',
        name: 'settingProfile',
        label: '个人资料',
        icon: 'user-filled',
        url: 'Setting/Profile'
      },
      {
        path: '/setting/security',
        name: 'settingSecurity',
        label: '安全设置',
        icon: 'lock',
        url: 'Setting/Security'
      }
    ]
  }
]);
</script>

<style lang="less" scoped>
    .header{
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        height: 100%;
        background-color: #333;
    }
    .icons{
        width: 20px;
        height: 20px;

    }
    .l-content{
        display: flex;
        align-items: center;
        .el-button{
            margin-right: 20px;
        }
    }
    .r-content{
        /* 用户头像 */
        .user{
            width: 40px;
            height: 40px;
            border-radius: 50%;
        }
    }
    /* 样式穿透 */
    :deep(.bread .el-breadcrumb-item){
        color: #fff !important;
        cursor: pointer !important;
    } 
</style>


