<template>
	<div class="child">
		<h3>我是Child组件（子）</h3>
		<h2>{{ p }}</h2>
		<h2>{{ n }}	</h2>
	</div>
</template>

<script>
	import {ref } from 'vue'
	
	export default {
		name:'Child',
		

	    async setup(){
        // 等待异步完成后返回一个对象（不是原始值）
		let n= ref('sb')
        const result = await new Promise((resolve) => {
            setTimeout(() => {
                resolve(10)
            }, 2000)
        })
        const p = ref(result)
        return { p, n }
			
		}
	}
</script>

<style>
	.child{
		background-color: skyblue;
		padding: 10px;
	}
</style>