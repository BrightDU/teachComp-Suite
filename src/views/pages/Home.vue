<script lang="ts" setup>
import { onMounted, ref } from "vue";
import HomeScreen from "@/components/Home/HomeView/homeView.vue";


const toggledMakeNote = ref(false);
const isOnDragVerticalSplit = ref(false);

onMounted(async () => {
   // const sizes: any = localStorage.getItem("teachcomp-split-sizes");
});
</script>

<template>
    <div class="flex flex-row h-[100%] w-[100%]"> 
        <div id="" class="overflow-y-auto  w-[100%] h-[100%] relative">
            <div id="">
                <HomeScreen />
            </div>
            <div>

            </div>
        </div>
    </div>
</template>

<style lang="postcss">
.spanResizer {
    -webkit-app-region: no-drag;
    cursor: e-resize !important;
}
</style>
