import { defineStore } from "pinia";
import {ref} from "vue"
function initState(){
    return {
      isCollapse: false,
      tags: [
        {
          path: '/home',
          name: 'home',
          label: '首页',
          icon: 'home'
        },
      ],
      currentMenu:null
    };
}
export const useAllDataStore = defineStore('allData', () => {
//   ref state
//  computed() getters
//   function() zctions
  const state = ref(initState())
  // 选择菜单的方法,添加标签页
  function selectMenu(val){
    if(val.path==='home') return;
    let index = state.value.tags.findIndex(item=>item.path===val.path)
    if(index===-1){
      // 如果不存在，则添加到tags
        state.value.tags.push(val);
    }
    // 设置当前选中的菜单
    state.value.currentMenu = val;
  }
  function updateTags(tag){
    // 先找到对应的下标
    let index = state.value.tags.findIndex(item => item.name === tag.name);
    // 如果找到了，就删除
    if(index !== -1){
        state.value.tags.splice(index, 1);
    }
  }
  return {
    state,
    selectMenu,
    updateTags
  }
})