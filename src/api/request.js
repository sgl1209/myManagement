import axios from "axios";
import { ElMessage } from "element-plus"; 
import config from "@/config";
const service = axios.create({
    // baseURL:"http://localhost:5173/home"
    baseURL: config.baseApi
})


// 2. 请求拦截器：核心逻辑——对 searchUserData 接口特殊处理（不拼接 baseURL）
service.interceptors.request.use(
  function (config) {
    console.log("请求发送")
    return config;
  }, 
  function (error) {
    return Promise.reject(error);
  }
);
//拦截器是一个Promise实例，传入两个参数对成功和失败的结果进行处理
service.interceptors.response.use(
    (res)=>{
        console.log("=== 响应拦截器收到数据 ===", {
            status: res.status, // 看 HTTP 状态码（200 是成功，404 是没找到）
            resData: res.data   // 看原始响应数据（Mock 拦截的话会有 code:200）
        });
        // const {code,data,msg} = res.data
        // //这里检测状态码，返回data
        // if(code==200){
        //     console.log("返回了data")
        //     return data;
        // }
        // else{
        //     const NetWorkError = "网络错误"
        //     ElMessage.error(msg || NetWorkError)
        //     return Promise.reject(msg || NetWorkError)
        // }
        if(res.status===200 || res.status===201 || res.status==204){
            return res.data
        }
        
        else{
            ElMessage.error('网络错误')
    }}
)
// 创建一个核心函数request来接受请求参数传入service处理请求和响应
function request(options){
    
    options.method = options.method || 'get';
    // 关于get请求参数的调整
    // if(options.method.toLowerCase() === 'get'){
    //     options.params = options.data
    // }
    console.log("=== request 函数被调用 ===",{
        url: options.url,       // 看 URL 是不是 "api/user/searchUserData"
        method: options.method, // 看方法是不是 "get"
        params: options.params, // 看参数有没有传（比如 {username: "001"}）
        data: options.data      // 看 data 有没有值
    });
    let isMock = config.mock;
    if(options.mock !== undefined){
        isMock = options.mock
    }
        // 如果是线上环境，那么不能使用mock
    if(config.env == "prod"){
        service.defaults.baseURL=config.baseApi
    }
    else{
        service.defaults.baseURL= isMock? config.mockApi:config.baseApi
    }
    let currentBaseUrl = config.baseApi;
    // const searchUrl = "api/user/searchUserData";
    // const deleteUrl = "api/user/deleteUser";
    // // 处理search和delete接口的特殊情况
    // if(options.url === searchUrl || options.url === deleteUrl){
    //     // 如果是 searchUserData 或 deleteUser 接口，使用本地开发地址
    //     currentBaseUrl = "http://localhost:5173"; // 显式指定本地地址
    // }else {
    //     // 其他接口逻辑不变
    //     let isMock = config.mock;
    //     if(options.mock !== undefined) isMock = options.mock;
    //     currentBaseUrl = (config.env === "prod") ? config.baseApi : (isMock ? config.mockApi : config.baseApi);
    // }
    return service(
        {
            url: options.url,
            method:options.method,
            baseURL:currentBaseUrl,
            params:options.params || {},
            data:options.data || {}
        }
    )
}
export default request