// import.meta.env.MODE可以获取当前的运行环境
// import.meta.env.MODE：Vite 框架内置的环境变量属性，用于获取当前项目的 运行模式，默认值由启动命令决定：
// 执行 npm run dev（开发环境）：MODE 为 development；
// 执行 npm run build（生产环境打包）：MODE 为 production
// const env = import.meta.env.MODE || "prod"
// const EnvConfig = {
//     development:{
//         baseApi:"http://127.0.0.1:4523",
//         mockApi:"https://m1.apifoxmock.com/m1/7462821-7197313-default"
//     },
//     test:{
//         baseApi:"http://127.0.0.1:4523",
//         mockApi:"https://m1.apifoxmock.com/m1/7462821-7197313-default"
//     },
//     prod:{
//         baseApi:"http://127.0.0.1:4523",
//         mockApi:"https://m1.apifoxmock.com/m1/7462821-7197313-default"
//     }

// }
// export default {
//     env,
//     // 通过env来导出对应的config
//     // ...解构语法，将EnvConfig的属性一同导出，这样无需嵌套访问，可以直接使用
//     ...EnvConfig[env],
//     mock:false
// }
// import.meta.env.MODE可以获取当前的运行环境
// import.meta.env.MODE：Vite 框架内置的环境变量属性，用于获取当前项目的 运行模式，默认值由启动命令决定：
// 执行 npm run dev（开发环境）：MODE 为 development；
// 执行 npm run build（生产环境打包）：MODE 为 production
const env = import.meta.env.MODE || "prod"
const EnvConfig = {
  development:{
    baseApi:"http://localhost:8181",  // 修改为您的后端服务地址
    mockApi:"https://m1.apifoxmock.com/m1/7462821-7197313-default"
  },
  test:{
    baseApi:"http://localhost:8181",  // 修改为您的后端服务地址
    mockApi:"https://m1.apifoxmock.com/m1/7462821-7197313-default"
  },
  
  prod:{
    baseApi:"http://localhost:8181",  // 修改为您的后端服务地址
    mockApi:"https://m1.apifoxmock.com/m1/7462821-7197313-default"
  }
}
export default {
  env,
  // 通过env来导出对应的config
  // ...解构语法，将EnvConfig的属性一同导出，这样无需嵌套访问，可以直接使用
  ...EnvConfig[env],
  mock:false  // 关闭mock，使用真实的后端API
}
