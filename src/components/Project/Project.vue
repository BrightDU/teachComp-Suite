<script lang="ts" setup>
// import { NCard } from "naive-ui";
import { ref } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";

const store = useStore();
const router = useRouter();
const pathSelected = ref("");


const project = defineProps({  
    projectId: Number,
    projectTitleColor: String,
    projectTitle: String,
    projectCategory: String,
    projectLevel: String,
    projectDay: String,
    projectHeroImage: String,
    projectDescription: String,
})

async function selectRoute(path: string, projectid: any) { 
    // store.state.showUnRoutePage = "false";
    pathSelected.value = path;
    // localStorage.setItem("pathSelected", path);
    // localStorage.setItem("UnRoutePageSelected", "false");
    //localStorage.setItem('projectId', projectid); //stores project id to localstorage
    store.dispatch("changeProjectId", projectid);
    await router.push(path);
}

</script>

<template>
    <div class="w-[281px] h-[300px] top-[40px] justify-center project-bg" @click="selectRoute(`/projectoverview/${project.projectId}`, project.projectId)">
        <div class="project-hero-image" :style="{ backgroundImage: `url(${require('@/assets/images/banners-thumbnails/'+ project.projectHeroImage)})` }">
            <!-- <h1>{{ projectHeroImage }}</h1> -->
        </div>
        <div class="project-description project-text">
            <b><h4>{{ project.projectTitle }}</h4></b>
            <p>{{ project.projectDescription }}</p>
        </div>
        <div class="project-day project-text" :style="{ border: project.projectTitleColor, borderStyle: 'solid' }">
            <div class="project-text-div"><h1 class="project-daytext">{{ project.projectDay }}</h1></div>
        </div>
    </div>
</template>
<style lang="postcss">

.project-bg {
    background-color: #fff;
    color: #121212;
    border-radius: 20px 20px 20px 20px;
    position: relative;
    box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);
    transition: all 0.3s cubic-bezier(.25,.8,.25,1);
    cursor: pointer;
    outline: none;
}

.project-bg:hover {
  box-shadow: 0 10px 20px rgba(0,0,0,0.25), 0 10px 10px rgba(0,0,0,0.22);
}


.project-day {
    height: 27px;
    width: 140px;
    border-radius: 20px 20px 20px 20px;
    justify-content: center;
    
}

.project-daytext {
    justify-content: center;
    align-self: center;
    color: black;
}

.project-hero-image {
    height: 140px;
    border-radius: 20px 20px 0 0;
}

.project-text {
    margin: 10px 10px 20px 20px;
}
.project-text-div {
    justify-content: center;
    text-align: center;
}
</style>


