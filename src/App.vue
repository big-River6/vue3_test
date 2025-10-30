<template>
	<div class="app">
		<h3>我是App组件（祖），{{name}}--{{price}}</h3>


		<Suspense>
			<template #default>
				<Child />
			</template>
			<template #fallback>
				<div>正在加载中。。。</div>
			</template>
		</Suspense>


	</div>
</template>

<script>
import { reactive, toRefs, provide, defineAsyncComponent } from 'vue'
let Child = defineAsyncComponent(() => import('./components/child.vue'))//引入子组件
export default {
	name: 'App',
	components: { Child },
	setup() {
		let car = reactive({ name: '奔驰', price: '40W' })
		provide('car', car) //给自己的后代组件传递数据
		return { ...toRefs(car) }
	}
}
</script>

<style>
.app {
	background-color: gray;
	padding: 10px;
}
</style>