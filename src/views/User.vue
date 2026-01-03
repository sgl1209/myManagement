<template>
    <div class="user-header">
        <el-button type="primary" @click="dialogFormVisible=true">新增</el-button>
        <el-dialog title="填写用户信息" v-model="dialogFormVisible">
            <el-form :model="form" :rules="dialogrules" ref="formRef">
                <el-form-item label="用户名" :label-width="formLabelWidth" prop="username">
                    <el-input v-model="form.username" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="状态" :label-width="formLabelWidth" prop="status">
                    <el-select v-model="form.status" placeholder="请填写状态">
                        <el-option label="活跃" value="1"></el-option>
                        <el-option label="隐身" value="0"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="年龄" :label-width="formLabelWidth" prop="age">
                    <el-input v-model.number="form.age" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="生日" :label-width="formLabelWidth" prop="birth">
                    <el-date-picker v-model="form.birth" type="date" placeholder="选择日期">
                    </el-date-picker>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="handleCancel('add')">取 消</el-button>
                <el-button type="primary" @click="handleAdd">确 定</el-button>
            </div>
        </el-dialog>
        <el-form :inline="true" :model="inlineform">
            <el-form-item label="请输入">
                <el-input placeholder="请输入用户名" v-model="inlineform.keyword"></el-input>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" class="select" @click="handleSearch(inlineform.id)" size="small">查询</el-button>
                <el-button type="primary" class="reset" v-if="issearch" size="small" @click="resetSearch">重置</el-button>
            </el-form-item>
        </el-form>
    </div>
    <div class="user-table">
        <el-table :data="pagedata" style="width: 100%">
            <!-- 表格列：遍历UserLabel渲染 -->
            <el-table-column v-for="(key, val) in UserLabel" :prop="val" :key="val" :label="key">
                <template #default="scope" v-if="val === 'status'">
                    {{ scope.row.status === 1 ? '活跃' : '隐身' }}
                </template>
            </el-table-column>
            <!-- 操作列 -->
            <el-table-column fixed="right" label="Operations" min-width="120">
                <template #=scope>
                    <el-button type="primary" size="small" @click="handleedit(scope.row)">修改</el-button>

                    <!-- 要把id传给方法来删除 -->
                    <el-button type="danger" size="small" @click="handleDelete(scope.row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-dialog title="修改用户信息" v-model="ChangeDialogFormVisible">
            <el-form :model="changeForm" :rules="dialogrules" ref="changeFormRef">
                <el-form-item label="用户名" :label-width="formLabelWidth" prop="username">
                    <el-input v-model="changeForm.username" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="状态" :label-width="formLabelWidth" prop="status">
                    <el-select v-model="changeForm.status" placeholder="请填写状态">
                        <el-option label="活跃" :value="1"></el-option>
                        <el-option label="隐身" :value="0"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="年龄" :label-width="formLabelWidth" prop="age">
                    <el-input v-model.number="changeForm.age" autocomplete="off"></el-input>
                </el-form-item>
                
                <el-form-item label="生日" :label-width="formLabelWidth" prop="birth">
                    <el-date-picker v-model="changeForm.birth" type="date" placeholder="选择日期">
                    </el-date-picker>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="handleCancel('change')">取 消</el-button>
                <el-button type="primary" @click="handleChange">确 定</el-button>
            </div>
        </el-dialog>
        <!-- 分页组件 -->
        <el-pagination layout="prev, pager, next" :current-page="currentPage" background :page-size="pagesize"
            :total="total" @current-change="handleChangePage"></el-pagination>
    </div>
</template>

<script setup>
// 1. 导入Vue核心API（统一放在最顶部）
import { ref, getCurrentInstance, onMounted, reactive, computed, toRaw } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'


// 2. 响应式状态定义（按“业务逻辑分类”排序：表单状态 → 列表数据 → 分页状态 → 搜索状态）
// 2.1 表单相关响应式状态
const inlineform = reactive({
    keyword: '' // 搜索关键词
})

// 2.2 列表数据相关响应式状态
const allUserData = ref([]) // 存储全量用户数据（页面初始化时请求）
const searchdata = ref([])  // 存储搜索结果数据（搜索时请求）
const pagedata = ref([])    // 存储当前页要展示的数据（分页后的数据）

// 2.3 分页相关响应式状态
const currentPage = ref(1)  // 当前页码（默认第1页）
const pagesize = ref(5)     // 每页显示条数（默认5条）
const total = ref(20)       // 数据总条数（初始默认20，后续会被接口数据覆盖）

// 2.4 搜索状态标记
const issearch = ref(false) // 是否处于搜索状态（控制“重置”按钮显示/隐藏，区分分页数据来源）

// 3. 常量配置（固定不变的配置项，放在响应式状态后）
// 表格列配置：key=列名，val=对应数据的属性名
const UserLabel = {
    id: '序号',
    username: "用户名",
    status: "用户状态",
    age: "年龄",
    birth: "生日"
}

// 4. 计算属性（依赖响应式状态，用于动态计算数据，放在状态和常量后）
// 计算当前页要展示的数据：根据“是否搜索”区分数据来源（搜索结果/全量数据）
const currentpagedata = computed(() => {
    // 计算分页的起始索引和结束索引（左闭右开区间）
    const startindex = pagesize.value * (currentPage.value - 1)
    const endindex = pagesize.value * currentPage.value

    // 区分数据来源：搜索状态用searchdata，非搜索状态用allUserData
    if (issearch.value) {
        return searchdata.value.slice(startindex, endindex)
    } else {
        return allUserData.value.slice(startindex, endindex)
    }
})

// 5. 工具/核心方法（按“业务流程”排序：数据请求 → 分页操作 → 搜索/重置）
// 5.1 获取Vue实例（用于调用全局api）
const { proxy } = getCurrentInstance()

// 5.2 数据请求方法：获取全量用户数据（页面初始化调用）
const getUserData = async () => {
    try {
        // 调用接口获取全量用户数据
        const data = await proxy.$api.user.getUserData()
        // 更新全量数据和总条数
        data.sort((a,b)=>a.id-b.id)
        allUserData.value = data
        total.value = data.length
        // 初始化时，计算并赋值第1页数据
        pagedata.value = currentpagedata.value
        // 按照id由小到大排序
        
        // 调试用：格式化打印全量数据（解决[object Object]无法查看具体内容的问题）
        // console.log('全量用户数据：', JSON.stringify(allUserData.value, null, 2))
    } catch (error) {
        console.error('获取全量用户数据失败：', error)
    }
}

// 5.3 分页操作方法：页码切换时更新当前页数据
const handleChangePage = (val) => {
    // 更新当前页码为用户选择的页码
    currentPage.value = val
    // 重新计算当前页数据并赋值给pagedata
    pagedata.value = currentpagedata.value
}

// 5.4 搜索相关方法：处理搜索逻辑
const handleSearch = async () => {
    // 若关键词为空，不执行搜索
    if (!inlineform.keyword.trim()) return

    try {
        // 构造搜索参数（按用户名搜索）
        const config = { username: inlineform.keyword }
        // 调用接口获取搜索结果
        const data = await proxy.$api.user.searchUserData(config)
        
        // 更新搜索相关状态：标记为搜索状态、存储搜索结果、更新总条数
        issearch.value = true
        searchdata.value = data
        total.value = searchdata.value.length
        
        // 搜索后重置为第1页，并计算第1页数据
        currentPage.value = 1
        pagedata.value = currentpagedata.value
        
        // 调试用：格式化打印搜索结果
        console.log('搜索结果数据：', JSON.stringify(searchdata.value, null, 2))
        console.log('搜索结果总条数：', searchdata.value.length)
    } catch (error) {
        console.error('搜索用户数据失败：', error)
    }
}

// 5.5 搜索相关方法：处理重置逻辑（恢复到非搜索状态）
const resetSearch = () => {
    // 重置搜索关键词
    inlineform.keyword = ''
    // 标记为非搜索状态
    issearch.value = false
    // 重置总条数为全量数据的条数
    total.value = allUserData.value.length
    // 重置为第1页，并重新计算第1页数据（全量数据的第1页）
    currentPage.value = 1
    pagedata.value = currentpagedata.value
}
//  5.6 删除用户方法（示例，实际删除逻辑需要根据具体需求实现）
const handleDelete = async (val) => {
    try {
        // 弹出确认框
        await ElMessageBox.confirm('确定要删除该用户吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        })
        // 调用接口删除用户
        await proxy.$api.user.deleteUser(val)
        // 成功后提示并刷新数据
        ElMessage.success('用户删除成功')
        // 如果此时是搜索状态，删除后也需要更新搜索结果
        if(issearch.value){

        }
        getUserData() // 重新获取全量数据
    } catch (error) {
        if (error !== 'cancel') {
            ElMessage.error('删除用户失败，请稍后重试')
            console.error('删除用户失败：', error)
        }
    }
}
const dialogFormVisible = ref(false)
const ChangeDialogFormVisible = ref(false)
const form = reactive({
    username: '',
    status: '',
    birth: '',
    age: ''
})
const changeForm = reactive({
    id: '',
    username: '',
    status: '',
    birth: '',
    age: ''
})

const dialogrules = reactive({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { max: 50, message: '用户名长度不能超过50个字符', trigger: 'blur' } // 新增长度校验
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'change' } // 确保必填
  ],
  birth: [
    { required: false, message: '请输入生日', trigger: 'blur' }, // 可选，所以required: false
    { pattern: /^\d{4}-\d{2}-\d{2}$/, message: '生日格式应为yyyy-MM-dd（如1998-01-01）', trigger: 'blur' }, // 格式校验
    { max: 20, message: '生日长度不能超过20个字符', trigger: 'blur' }
  ],
  age: [
    { required: false, message: '请输入年龄', trigger: 'blur' }, // 可选
    { type: 'number', message: '年龄必须是数字', trigger: 'blur' }, // 确保输入是数字
  ]
});
const formLabelWidth = '80px'
const formRef = ref(null)
const changeFormRef = ref(null)
const handleCancel = (type)=>{
    if(type==='change')
    {
        ChangeDialogFormVisible.value = false
        changeForm.birth=''
        changeForm.username=''
        changeForm.status=''
        changeForm.age=''
        return
    }
    else if(type==='add'){
        dialogFormVisible.value = false
        ChangeDialogFormVisible.value = false
        form.birth=''
        form.username=''
        form.status=''
        form.age=''  
    }  
}
const handleAdd = async ()=>{
    if(!formRef.value){
        return
    }
    try{
        await formRef.value.validate()
        const newUser = {
            username: form.username.trim(), // 去空格，避免空字符串
            // status：必填，表单校验已确保有值，转为Number（'1'→1，'0'→0）
            status: Number(form.status),
            // age：可选，有值则转Number，无值则undefined（不传给后端）
            age: form.age ? Number(form.age) : undefined,
            // birth：可选，有值则去空格，无值则undefined
            birth: form.birth ? form.birth.trim() : undefined
        };
        dialogFormVisible.value = false
        const res = await proxy.$api.user.addUser(newUser)
        if(res.status == 201){
            ElMessage.success('用户添加成功')
            form.birth=''
            form.username=''
            form.status=''
            form.age=''
            getUserData()
        }
    }catch (error){
        console.error('添加用户失败：', error)
        if(error.response && error.response.data && error.response.data.message){
            ElMessage.error(error.response.data.message)
    }
    }
}
const handleedit = (row)=>{
// 深拷贝form的响应式对象row到changeForm
    const rowdata = toRaw(row)
    const copyRow = JSON.parse(JSON.stringify(rowdata))
    ChangeDialogFormVisible.value = true
    changeForm.id = copyRow.id
    changeForm.username = copyRow.username
    changeForm.status = copyRow.status
    changeForm.birth = copyRow.birth 
    ? new Date(copyRow.birth).toISOString().split('T')[0] 
    : ''
    changeForm.age = copyRow.age ? Number(copyRow.age) : undefined
    ChangeDialogFormVisible.value = true
    
}
const handleChange = async (row)=>{
    if(!changeFormRef.value){
        return
    }
    try{
        await changeFormRef.value.validate()
        const changeData = {
            id: changeForm.id,
            username: changeForm.username.trim(), // 去空格，避免空字符串
            // status：必填，表单校验已确保有值，转为Number（'1'→1，'0'→0）
            status: Number(changeForm.status),
            // age：可选，有值则转Number，无值则undefined（不传给后端）
            age: changeForm.age ? Number(changeForm.age) : undefined,
            // birth：可选，有值则去空格，无值则undefined
            birth: changeForm.birth ? changeForm.birth.trim() : undefined
        };
        // 发送更新请求，等待响应
        await proxy.$api.user.updateUser(changeData)
        ElMessage.success('用户更新成功')
        ChangeDialogFormVisible.value = false
        getUserData()
    }catch (error){
        ElMessage.error('用户更新失败，请稍后重试')
        console.error('更新用户失败：', error)
    }
}
// 6. 生命周期钩子（放在最后，按执行顺序排序）
// 页面挂载完成后，初始化获取全量用户数据
onMounted(() => {
    getUserData()
})
</script>

<style scoped>
/* 表单右浮样式（添加scoped避免样式污染） */
.user-header .el-form {
    float: right;
}

/* 可选：添加表格和分页的间距，优化布局 */
.user-table {
    margin-top: 20px;
    height:520px;
    .el-pagination{
        position: absolute;
        right:10px;
        bottom:0px

    }
}
.user-table .el-pagination {
    margin-top: 16px;
    text-align: right;
}
.el-dialog{
    width:300px;
    .el-form{
        display: flex;
        margin-top:5px;
    }
    .dialog-footer{
        text-align: right;
    }
}
</style>