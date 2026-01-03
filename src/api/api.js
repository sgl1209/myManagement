import { mock } from "mockjs";
import request from "./request";
//整个项目api统一管理
// 首页相关api
const homeapi = {
    getTableData:()=>{
        // return request返回的Promise结果
        return request(
            {
                url:"api/home/getTableData",
                method: "get",
                mock:true
            }
        )
    },
    getCountData:()=>{
        return request(
            {
                url:"api/home/getCountData",
                method:'get',
                mock:true,
            }
        )
    },
    getChartData:()=>{
        return request({
            url:"api/home/getChartData",
            method:"get",
            mock:true
        })
    }
}
//用户相关api
const userapi = {
  getUserData:()=>{
    return request({
      url:'api/sys-users',  // 修改为后端实际的API路径
      method:'get',
      mock:false,
    })
  },
//   searchUserData:(params)=>{
//     return request({
//       url:'api/sys-users/username/' + params.username,  // 修改为根据用户名查询的API路径
//       method:'get',
//       mock:false,
//     })
//   },
// 模糊匹配
  searchUserData:(params)=>{
    const queryParams = new URLSearchParams();
    queryParams.append('username', params.username);
  
    return request({
        url:'api/sys-users/search?' + queryParams.toString(),  // 使用查询参数
        method:'get',
        mock:false,
    })
    },
  deleteUser:(data)=>{
    return request({
      url:'api/sys-users/' + data.id,  // 修改为删除用户的API路径
      method:'delete',  // 修改为DELETE方法
      mock:false,
    })
  },
  // 新增添加用户的方法
  addUser:(data)=>{
    return request({
      url:'api/sys-users',  // 添加用户的API路径
      method:'post',  // 修改为POST方法
      mock:false,
      data:data
    })
  },
  // 新增更新用户的方法
  updateUser:(data)=>{
    return request({
      url:'api/sys-users/' + data.id,  // 更新用户的API路径
      method:'put',  // 修改为PUT方法
      mock:false,
      data:data
    })
  },
  // 新增检查用户名是否存在的方法
  checkUsername:(username)=>{
    return request({
      url:'api/sys-users/check-username/' + username,  // 检查用户名是否存在的API路径
      method:'get',
      mock:false,
    })
  }
}

// //用户相关api
// const userapi = {
//     getUserData:()=>{
//         return request({
//             url:'api/user/getUserData',
//             method:'get',
//             mock:true,
//         })
//     },
//     searchUserData:(params)=>{
//         return request({
//             url:'api/user/searchUserData',
//             method:'get',
//             mock:true,
//             params:params
//         })
//     },
//     deleteUser:(data)=>{
//         return request({
//             url:'api/user/deleteUser',
//             method:'post',
//             mock:true,
//             data:data
//         })
//     }
// }
// 请求首页左侧的表格数据,mock拦截路径为/api/home/getTableData,因此设立homeapi并导出，其余同样原理
export default {
    home:homeapi,
    user:userapi
}