//引入的不再是vue构造函数，引入的是一个叫crateApp的工厂函数
import { createApp } from 'vue'
import App from './App.vue'

//创建应用实例对象--app(类似于vue2中的vm,但app比vm更轻)
let app =createApp(App)
console.log("@@",app);

//挂载
app.mount('#app')
// app.$mount('#app')  vue2的写法
 