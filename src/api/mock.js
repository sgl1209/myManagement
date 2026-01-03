import Mock from 'mockjs';
// import homeapi from './mockData/home.js'
import {userdata} from './mockData/user.js'
// 1拦截的路径2方法3制造输出的数据
// 拦截搜索请求并处理筛选逻辑
// 拦截搜索接口（精确匹配路径+动态参数）
Mock.mock(/\/api\/user\/searchUserData/, 'get', (options) => {
  const { url } = options;
  const params = new URLSearchParams(url.split('?')[1] || '');
  
  const searchParams = {
    username: params.get('username') || '',
    status: params.get('status') || undefined,
    age: params.get('age') || undefined
  };

  const filteredData = userdata.filter(user => {
    return (
      (searchParams.username ? user.username.includes(searchParams.username) : true) &&
      (searchParams.status ? user.status == searchParams.status : true) &&
      (searchParams.age ? user.age == searchParams.age : true)
    );
  });

  return {
    code: 200,
    data: filteredData,
    message: 'success'
  };
});

Mock.mock(/\/api\/user\/deleteUser/, 'post', (options) => {
  const { url } = options;
  const data = JSON.parse(options.body);
  
  const userId = data.id;
  console.log('删除用户ID：', userId);
  if (!userId) {
    return {
      code: 400,
      message: 'User ID is required'
    };
  }else {
    // 模拟删除操作
    return {
      code: 200,
      message: 'User deleted successfully'
    };
  }
})

// console.log('🚀 Mock服务已启动，拦截路径：/api/user/searchUserData');

export default Mock;

