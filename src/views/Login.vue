<script setup>
</script>
<template>
    <div class="body-Login">
        <el-form class="form-container">
            <el-form-item label="用户名" label-width="60px">
                <el-input type="input" placeholder="请输入用户名"></el-input>
            </el-form-item>
            <el-form-item label="密码" label-width="60px">
                <el-input type="password" placeholder="请输入密码" show-password></el-input>
            </el-form-item>
            <el-form-item>
                <el-button class="btn-item" type="primary" plain>登录</el-button>
            </el-form-item>
        </el-form>
    </div>
</template>

<style>
.body-Login {
    width: 100%;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #f0f2f5;
    margin: 0; /* 清除默认边距 */
}

.form-container {
    width: 350px; /* 适当加宽，让输入框更舒适 */
    padding: 30px;
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}
.btn-item {
    display: flex;
    align-items: center;
    justify-content: center
}
/* 优化表单项布局：标签右对齐，输入框占满剩余宽度 */
.el-form-item {
    margin-bottom: 20px; /* 增大项间距，更美观 */
}
</style>