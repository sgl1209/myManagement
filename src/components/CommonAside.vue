<template>
    <el-aside :width="width">
        <el-menu :collapse="isCollapse" :collapse-transition="false">
            <h3 v-show="!isCollapse">通用后台管理系统</h3>
            <h3 v-show="isCollapse">后台</h3>
            <el-menu-item v-for="item in noChildren" :index="item.path" :key="item.path" @click="handleMenuSelect(item)">
                <component class="icons" :is="item.icon" ></component>
                <span>{{ item.label }}</span>
            </el-menu-item>
            <el-sub-menu v-for="item in hasChildren" :index="item.path" :key="item.path" >
                <template #title>
                    <component class="icons" :is="item.icon" ></component>
                    <span>{{ item.label }}</span>
                </template>
                <el-menu-item-group>
                    <el-menu-item v-for="(SubItem,ItemIndex) in item.children" :index="SubItem.path" :key="SubItem.path" @click="handleMenuSelect(SubItem)">
                        <component class="icons" :is="SubItem.icon" ></component>
                        <span>{{ SubItem.label }}</span>
                    </el-menu-item>
                </el-menu-item-group>
            </el-sub-menu>
        </el-menu>

    </el-aside>

</template>

<script setup>
import {ref, computed} from 'vue'
import {useAllDataStore} from '@/stores/index.js'
import {useRoute,useRouter} from 'vue-router'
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

const noChildren = computed(() => list.value.filter(item=>!item.children))
const hasChildren = computed(() => list.value.filter(item=>item.children))
const store = useAllDataStore()
const router = useRouter();
// 获取是否折叠的状态
const isCollapse = computed(() => store.state.isCollapse)
const width = computed(() => store.state.isCollapse? '64px' : '180px')
const route = useRoute();
const handleMenuSelect = (item) => {
    router.push(item.path);
    // 将选中的菜单添加到标签页
    store.selectMenu(item);
};
</script>

<style lang="less" scoped>
    .icons{
        width: 18px;
        height: 18px;
        margin-right:5px;
    }
    .el-menu{
        background-color: #545c64;
        border-right: none;
        h3{
            color: #fff;
            line-height: 48px;
            text-align: center;
        }
    }
    .el-aside{
        height: 100vh;
        background-color: #545c64;
    }
</style>