import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
// 手动导入elementplus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { createPinia } from 'pinia'
import api from '@/api/api'
import Mock from '@/api/mock'
// 全局注册图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const pinia = createPinia()
const app = createApp(App)
// 将api定义为全局属性，后续通过实例调用api方法
app.config.globalProperties.$api = api

app.use(ElementPlus).use(pinia)
app.use(router).mount('#app')
// 引入图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
