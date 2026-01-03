<script setup>
import {ref, computed} from 'vue'
import { useRoute, useRouter } from 'vue-router';
import { useAllDataStore } from '@/stores/index.js';
const store = useAllDataStore();
const tags = computed(()=>store.state.tags)
const route = useRoute();
const router = useRouter();
const handleMenu = (tag) => {
    router.push(tag.path)
    store.selectMenu(tag);
};
const closeTag = (tag,index) => {
    // 首先更新store中的tags
    store.updateTags(tag);
    if(route.name === tag.name){
        store.selectMenu(tags.value[index-1]||tags.value[0]);
        router.push((tags.value[index-1].path||tags.value[0].path));
    }
};
</script>
<template>
    <div class="tags">
        <!-- closable属性 -->
        <el-tag type="info" @close="closeTag(tag,index)" v-for="(tag,index) in tags" 
        :key="tag.name"
        :label="tag.label"
        @click="handleMenu"
        :closable="tag.name !== 'home'"
        :effect="route.name === tag.name? 'dark':'plain'">
            {{ tag.label }}
        </el-tag>

    </div>
</template>

<style lang="less" scoped>
</style>