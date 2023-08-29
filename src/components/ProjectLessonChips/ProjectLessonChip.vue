<script lang="ts" setup>
//handles external link
// const clickLink = (link: string, newWindow = false, title = "TeachComp") => {
//     let params: any = { link };
//     params.title = title;
//     if (newWindow) params["windowed"] = true;
//     ipcRenderer.send("clickExternalLink", params);

import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';

const pathSelected = ref("");
const store = useStore();
const router = useRouter();
// };
const chip = defineProps({
   lessonChipId: String,  
   lessonChipTitle: String,
   lessonChipBackgroundColor: String,
   lessonSelectedProjectOverviewId: String,
})

async function selectRoute(path: string) {
    store.state.showUnRoutePage = "false";
    pathSelected.value = path;
    localStorage.setItem("pathSelected", path);
    localStorage.setItem("UnRoutePageSelected", "false");
    await router.push(path);
}


// console.log(lessonSelectedProjectOverviewId);
// console.log(lessonChipId);
//:style="{ backgroundColor: lessonChipBackgroundColor }
</script>

<template>
    <div class="" @click="selectRoute(`/projectoverview/${lessonSelectedProjectOverviewId}/lessons/${lessonChipId}`)">
        <button class="btn">{{ lessonChipTitle }}</button>
    </div>
</template>
<style>
    .btn {
        border-radius: 45px;
        background-color: #00a397;
        width: 130px;
        padding: 10px;
        color: "#121212";
        text-align: center;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        font-weight: 300;
        box-shadow: 0px 8px 15px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease 0s;
        cursor: pointer;
        outline: none;
    }
    .btn:hover {
        background-color: #9700a3;
        box-shadow: 0px 8px 15px rgba(0, 0, 0, 0.1);
        color: #fff;
        transform: translateY(-7px);
         border-radius: 45px;
    }
    
</style>
