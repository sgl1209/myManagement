<template>
<div>home</div>
    <el-row class="home" :gutter="20">
        <!-- 三分之一用来展示card -->
        <el-col :span="8" style="margin-top:20px">
            <el-card shadow="hover">
                <div class="user">
                    <img :src="getImageUrl('user')">
                    <div class="user-info">
                        <p class="user-info-admin">admin</p>
                        <p>超级管理员</p>
                    </div>
                </div>
                <div class="login-info">
                    <p>上次登录时间:111</p>
                    <p>登录地点：北京</p>
                </div>
            </el-card>
            <el-card shadow="hover" class="user-table">
                <!-- 当 el-table 元素中注入 data 对象数组后，在 el-table-column 中用 prop 属性
                 来对应对象中的键名即可填入数据，用 label 属性来定义表格的列名。 可以使用 width 属性来定义列宽。 -->
                <el-table :data="tableData">
                    <el-table-column
                    v-for="(val,key) in tableLabel"
                    :key="key"
                    :prop="key"
                    :label="val">

                    </el-table-column>
                </el-table>
            </el-card>
        </el-col>
        <!-- 剩下三分之二用来展示其他数据 -->
         <el-col :span="16" style="margin-top: 20px;">
            <div class="usercount">
                <el-card :body-style="{display:'flex',padding:0}" v-for="item in countData" :key="item.name">
                <!-- component是vue内置的标签，通过:is来确定最终 标签的名称 -->
                 <!-- div用来填充card-->
                 <div class="card">
                    <component :is="item.icon" class="icons" :style="{background:item.color}"></component>
                    <div class="detail">
                        <p class="txt">{{ item.name }}</p>
                        <p class="num">￥{{ item.value }}</p>  
                    </div>
                 </div>
                </el-card>
            </div>
            <!-- flex弹性盒子，让多个数据卡片弹性排列 -->
            <el-card class="firstchart">
                <div ref="chart" style="height: 240px;width: 100%;"></div>
            </el-card>
            <!-- 将剩余两个图标放在一个div里 -->
            <div class="graph">
                <el-card>
                    <div ref="userchart" style="height: 160px;width:auto"></div>
                </el-card>
                <el-card>
                    <div ref="videochart" style="height: 160px;width:auto"></div>
                </el-card>
            </div>
         </el-col>
    </el-row>
</template>

<script setup>
// 获取实例对象访问api全局属性
import {ref, getCurrentInstance, onMounted, reactive} from 'vue'
import * as echarts from 'echarts'
const tableData=ref([])
const countData = ref([])
const xOptions = reactive({
  // 基础样式
  color: ['#4299e1', '#38bdf8', '#60a5fa', '#93c5fd', '#bfdbfe'], // 主题色数组
  tooltip: {
    trigger: 'axis', // 坐标轴触发提示框
    axisPointer: { type: 'shadow' }, // 阴影指示器（柱状图适用，折线图自动适配）
    padding: [8, 12],
    textStyle: { fontSize: 12 },
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 4
  },
  legend: {
    show: true,
    top: 10,
    left: 'center',
    textStyle: { fontSize: 12, color: '#333' },
    itemWidth: 12,
    itemHeight: 12,
    padding: [0, 20]
  },
  grid: {
    left: '10%',
    right: '5%',
    bottom: '15%',
    top: '15%',
    containLabel: true // 包含坐标轴标签
  },
  // X轴配置
  xAxis: {
    type: 'category',
    data: [], // 动态填充类目数据
    axisLabel: {
      fontSize: 11,
      color: '#666',
      rotate: 0, // 可根据类目长度调整旋转角度
      interval: 0 // 强制显示所有标签
    },
    axisLine: { lineStyle: { color: '#e5e7eb' } },
    axisTick: { show: false },
    splitLine: { show: false }
  },
  // Y轴配置
  yAxis: {
    type: 'value',
    nameTextStyle: { fontSize: 11, color: '#666' },
    axisLabel: {
      fontSize: 11,
      color: '#666',
      formatter: '{value}' // 可自定义格式化（如：{value}%、{value}元）
    },
    axisLine: { show: false },
    axisTick: { show: false },
    splitLine: { lineStyle: { color: '#f3f4f6' } }
  },
  // 系列配置（柱状图/折线图需各自扩展）
  series: []
});
// const pieOptions = reactive({
const pieOptions = reactive({
  color: [
    '#4299e1', '#38bdf8', '#60a5fa', '#93c5fd', 
    '#bfdbfe', '#dbeafe', '#eff6ff' // 新增浅色调，适配更多数据项
  ],
  tooltip: {
    trigger: 'item',
    padding: [10, 14],
    textStyle: { fontSize: 12, fontWeight: 500 },
    backgroundColor: 'rgba(0, 0, 0, 0.8)', // 加深背景，提升对比度
    borderRadius: 6,
    border: '1px solid rgba(255, 255, 255, 0.1)', // 边框增加质感
    formatter: '{b}: {c} ({d}%)',
    transitionDuration: 0.3, // 过渡动画，更流畅
    pointerOffset: 10 // 调整提示框位置，避免遮挡
  },
  legend: {
    show: true,
    bottom: 20,
    left: 'center',
    textStyle: { fontSize: 12, color: '#444', fontWeight: 400 },
    itemWidth: 14,
    itemHeight: 14,
    itemGap: 16, // 增加图例间距，避免拥挤
    padding: [0, 20], // 左右内边距，适配小屏幕
    formatter: (name) => {
      // 图例文字超出省略（适配长名称）
      return name.length > 8 ? `${name.slice(0, 8)}...` : name;
    }
  },
  series: [
    {
      name: '数据统计',
      type: 'pie',
      radius: ['45%', '75%'], // 调整环形比例，更协调
      center: ['50%', '45%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 6, // 增大圆角，更柔和
        borderColor: '#fff',
        borderWidth: 2,
        shadowBlur: 8, // 增加阴影，提升层次感
        shadowOffsetX: 0,
        shadowOffsetY: 2,
        shadowColor: 'rgba(0, 0, 0, 0.1)'
      },
      label: {
        show: true,
        position: 'center',
        fontSize: 15,
        fontWeight: 600,
        color: '#2d3748', // 文字颜色加深，更清晰
        formatter: () => {
          // 中心文字显示总计（如果需要）
          const total = videoData.reduce((sum, item) => sum + item.value, 0);
          return `总计\n${total}`;
        }
      },
      labelLine: {
        show: true,
        length: 18,
        length2: 12,
        lineStyle: { 
          color: '#666', 
          width: 1.2 // 线条加粗，更清晰
        }
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 12, //  hover时增强阴影
          shadowColor: 'rgba(66, 153, 225, 0.3)',
          scale: 1.05 // 轻微放大，提升交互感
        },
        label: {
          show: true,
          fontSize: 18,
          fontWeight: 'bold',
          color: '#4299e1' // hover时中心文字变色
        },
        labelLine: {
          lineStyle: {
            color: '#4299e1',
            width: 1.5
          }
        }
      },
      data: [],
      animation: true,
      animationDuration: 1000, // 入场动画时长
      animationEasingUpdate: 'quinticInOut' // 动画缓动效果，更流畅
    }
  ]
});
//   color: ['#4299e1', '#38bdf8', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'],
//   tooltip: {
//     trigger: 'item', // 饼图项触发
//     padding: [8, 12],
//     textStyle: { fontSize: 12 },
//     backgroundColor: 'rgba(0, 0, 0, 0.7)',
//     borderRadius: 4,
//     formatter: '{b}: {c} ({d}%)' // 提示框格式：名称+数值+百分比
//   },
//   legend: {
//     show: true,
//     bottom: 10,
//     left: 'center',
//     textStyle: { fontSize: 12, color: '#333' },
//     itemWidth: 12,
//     itemHeight: 12
//   },
//   series: [
//     {
//       name: '数据统计',
//       type: 'pie',
//       radius: ['40%', '70%'], // 环形饼图（内半径/外半径）
//       center: ['50%', '45%'], // 图表中心位置
//       avoidLabelOverlap: false,
//       itemStyle: {
//         borderRadius: 4,
//         borderColor: '#fff',
//         borderWidth: 2 // 饼图项边框（白色分隔）
//       },
//       label: {
//         show: true,
//         position: 'center'
//       },
//       emphasis: {
//         label: {
//           show: true,
//           fontSize: 16,
//           fontWeight: 'bold'
//         }
//       },
//       labelLine: {
//         show: true,
//         length: 15,
//         length2: 10,
//         lineStyle: { color: '#999' }
//       },
//       data: [] // 动态填充饼图数据
//     }
//   ]
// });
const observer = ref({})

const {proxy} = getCurrentInstance()
// 发送请求到数据接口
const getTableData = async () => {
    const data = await proxy.$api.home.getTableData()
    console.log(data)
    tableData.value = data
}
const getCountData = async () => {
    const data = await proxy.$api.home.getCountData()
    console.log(data)
    countData.value = data
}
const getChartData = async ()=>{
    const {orderData,userData,videoData} = await proxy.$api.home.getChartData()
    console.log(videoData)
    // 渲染第一个图表
    xOptions.xAxis.data = orderData.date
    // Object.keys(orderData.data[0]),返回name = [苹果，小米，华为，oppo，vivo]
    // 0 :  {苹果: 3049, 小米: 1629, 华为: 2368, oppo: 4828, vivo: 2729, …}     1 :  {苹果: 2949, 小米: 1369, 华为: 4598, oppo: 2454, vivo: 2127, …}     2 :  {苹果: 3252, 小米: 1121, 华为: 4128, oppo: 1127, vivo: 2793, …}     3 :  {苹果: 2898, 小米: 3065, 华为: 3228, oppo: 2730, vivo: 1460, …}     4 :  {苹果: 2627, 小米: 1742, 华为: 3131, oppo: 4900, vivo: 4410, …}     5 :  {苹果: 3736, 小米: 3692, 华为: 4393, oppo: 2893, vivo: 3955, …}     6 :  {苹果: 4670, 小米: 3626, 华为: 3461, oppo: 4292, vivo: 2496, …}  
    xOptions.series = Object.keys(orderData.data[0]).map(val =>{
        //这里遍历后series就拥有每个品牌和该品牌所有月份销量的对象data了，就拥有了多条折线
        return {
            // val就是遍历上述返回的数组的值
            name:val,
            // 遍历data中每个对象，即各个月份的销量，从中根据val提取出对应品牌所有月份的销量，并返回给data属性
            data:orderData.data.map(item => item[val]),
            type:'line'
        }
    })
    const firstChart = echarts.init(proxy.$refs['chart'])
    firstChart.setOption(xOptions)
    // 渲染第二个
    xOptions.xAxis.data = userData.map(item=>item.date)
    xOptions.series = [
        {
            name:"新增用户",
            data:userData.map(item=>item.new),
            type:'bar'
        },
        {
            name:"活跃用户",
            data:userData.map(item=>item.active),
            type:'bar'
        }
    ]
    const userchart = echarts.init(proxy.$refs['userchart'])
    userchart.setOption(xOptions)
    //渲染第三个
    pieOptions.label = videoData.map(item=>item.name)
    pieOptions.series = [
        {
            data:videoData.map(item=>item.value),
            type:'pie'
        }
    ]
    const videoChart = echarts.init(proxy.$refs['videochart'])
    videoChart.setOption(pieOptions)
    // 监听页面的变化,resizeobserver,监听页面变化后调用回调函数，重新渲染图表
    observer.value = new ResizeObserver((en)=>{
        firstChart.resize()
        userchart.resize()
        videoChart.resize()
    })
    if(proxy.$refs['userchart']){
        observer.value.observe(proxy.$refs['userchart'])
    }
}
// 表格数据对象
// const tableData = [
//   {
//     name: "Java",
//     todayBuy: 100,
//     monthBuy: 200,
//     totalBuy: 300
//   },
//   {
//     name: "Python",
//     todayBuy: 100,
//     monthBuy: 200,
//     totalBuy: 300
//   }
// ];

// 表格列标签对象
const tableLabel = {
  name: "课程",
  todayBuy: "今日购买",
  monthBuy: "本月购买",
  totalBuy: "总购买"
};
const getImageUrl = (user) =>{
    // 基于base路径定义一个url对象（url, base）
    return new URL(`../assets/images/${user}.png`,import.meta.url).href
}

onMounted(()=>{
    getTableData(),
    getCountData(),
    getChartData()
}
)
</script>

<style lang="less" scoped>
.home{
    height: 100%;
    overflow: hidden;
    .user{
        display: flex;
        align-items: center;
        border-bottom: 1px solid #ccc;
        img{
            width: 150px;
            height: 150px;
            border-radius: 50%;
            margin-right: 40px;
        }
    }
}
.user-info{
    p{
        line-height: 40px;
    }
    .user-info-admin{
        font-size: 20px;
    }
}
.login-info{
    p{
        line-height: 30px;
        font-size: 14px;
        color: #999;
    }
}
.user-table{
    margin-top: 20px;
}
.usercount{
    display: flex;
    // flex-wrap控制换行
    flex-wrap: wrap;
    // 等间距分隔
    justify-content: space-between;
    .el-card{
        width:32%;
        margin-bottom: 10px;
        
    }
    .icons{
        width:80px;
        height: 80px;
        display: flex;
        font-size: 30px;
        line-height: 80px;
        text-align: center;
        color: #fff;
    }
    .detail{
        margin-left: 15px;
        flex:1;
        padding: 12px;
        // flex-direction: column;
        // justify-content: center;
        .num{
            font-size: 20px;
            //  
        }
        .txt{
            font-size: 15px;
            margin-top: 0px;
            // text-align: center;
            color: #999;
        }
    }
    

}
.card{
    display: flex;
    height: 80px;
}
.graph{
    display: flex;
    margin-top: 20px;
    justify-content: space-between;
    .el-card{
        width:48%
    }
}
</style>