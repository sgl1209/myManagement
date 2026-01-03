<template>
    <RecycleScroller :items="list" :item-size="50" key-field="id" class="virtual-list">
        <!--  -->
        <template #default="{ item, index }">
            <div class="list-item">
                {{ item.name }}
            </div>
        </template>
    </RecycleScroller>
</template>

<script setup>
import { ref } from 'vue';
import {RecycleScroller} from 'vue3-virtual-scroller';
import 'vue3-virtual-scroller/dist/vue3-virtual-scroller.css';
// 模拟大量数据
const list = ref([]);
for (let i = 1; i <= 1000; i++) {
  list.value.push({ id: i, name: `Item ${i}` });
}
</script>

<style>
.virtual-list {
    height: 100vh;
    width: 300px;
    margin: 0 auto;
    border: 1px solid #ccc;
    border-radius: 4px;
    overflow-y: auto;
    background-color: #fff;
}
</style>
