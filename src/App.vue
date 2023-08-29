<script lang="ts" setup>
import { computed, onBeforeMount, onMounted, reactive, ref, watch } from "vue";
import TitleBar from "./components/TitleBar/TitleBar.vue";
import { NConfigProvider } from "naive-ui";
import MainView from "./views/Main.vue";
import { useStore } from "vuex";
import { onMountedRendererEvents } from "@/service/ipcRenderer";
import { darkTheme, NModal, NCard } from "naive-ui";
import { webFrame } from "electron";
import session from "./service/session/session";
import LeftSideMenuBar from "@/components/leftSideMenuBar/leftSideMenuBar.vue";
import {  NMessageProvider, NNotificationProvider, NDialogProvider } from "naive-ui";
import { AutoUpdateRendererEvents } from "@/service/AutoUpdater/AutoUpdaterRendererProcessEvents";
import { ipcRenderer } from "electron";
// import { PrayerListIpcRenderer } from "./IpcRendererOnEvents/IpcRendererOnEvents";
import { useRouter } from "vue-router";

const store = useStore();
const dark = computed(() => store.state.dark);
const showAllContent = ref(false);
const primaryColors = computed(() => store.state.primaryColors);
const projectLevel = computed(() => store.state.projectLevel);
const routeSelected = computed(() => store.state.route);
const router = useRouter();
const showRouteModal = ref(false);
const showLevelModal = ref(false);
const themeOverrides = {
    common: {
        primaryColor: "#FADF24",
        primaryColorHover: "#FADF24",
        primaryColorPressed: "#5acea7",
        primaryColorSuppl: "rgb(42, 148, 125)",
        popoverColor: "rgba(55, 65, 81, 1)",
        modalColor: "rgba(55, 65, 81, 1)",
        cardColor: "rgba(255, 255, 255, 1)",
    },
    dark: {
        primaryColor: "#FADF24",
    },
};

const zoomLevel = computed(() => store.state.frame.zoomLevel);

const changePrimaryColors = () => {
    themeOverrides.common.primaryColor = dark.value ? primaryColors.value.primaryColorDark : primaryColors.value.primaryColorLight;
    themeOverrides.common.primaryColorHover = dark.value ? primaryColors.value.primaryColorDark : primaryColors.value.primaryColorLight;
    themeOverrides.common.primaryColorSuppl = dark.value ? primaryColors.value.primaryColorDark : primaryColors.value.primaryColorLight;
    themeOverrides.common.popoverColor = dark.value ? "rgba(55, 65, 81, 1)" : "rgba(255, 255, 255, 1)";
    themeOverrides.common.modalColor = dark.value ? "rgba(55, 65, 81, 1)" : "rgba(255, 255, 255, 1)";
    themeOverrides.common.cardColor = dark.value ? "rgba(31, 41, 55, 1)" : "rgba(255, 255, 255, 1)";

    if (dark.value) document.documentElement.style.setProperty("--primaryColor", primaryColors.value.primaryColorDark);
    else document.documentElement.style.setProperty("--primaryColor", primaryColors.value.primaryColorLight);
};

const changeTheme = async () => {
    changePrimaryColors();
    let theme_Property = dark.value ? "dark" : "light";
    document.documentElement.setAttribute("theme", theme_Property);
};

//Teachcomp Destinations
const catalogs: Array<any> = [
    {
        title: "Web Programming",
        slug: "web-programming",
        path: "/catalogs/web",
        description: "Learn HTML, CSS and JAVASCRIPT",
        logo: "programming.svg",
        bgcolor: ""
    },
    {
        title: "Design",
        slug: "design",
        path: "/catalogs/design",
        description: "Learn UI/UX Design",
        logo: "design.svg",
        bgcolor: ""
    },
    // {
    //     title: "Computer Animation",
    //     slug: "computer-animation",
    //     path: "/catalogs/animation",
    //     description: "Learn 2D and 3D Animation",
    //     logo: "animation.svg",
    //     bgcolor: ""
    // },
    {
        title: "Assessment",
        slug: "assessment",
        path: "/catalogs/assessment",
        description: "Level up your skills.",
        logo: "music.svg",
        bgcolor: ""
    },
    {
        title: "Dictionary",
        slug: "dictionary",
        path: "/catalogs/dictionary",
        description: "Find and see the meaning and pictures of various computing tools and devices.",
        logo: "glossary.svg",
        bgcolor: ""
    }
    // {
    //     title: "Unplugged",
    //     slug: "unplugged",
    //     path: "/catalogs/unplugged",
    //     description: "Learn to do computing away from the computer.",
    //     logo: "glossary.svg",
    //     bgcolor: ""
    // },
    
];


onBeforeMount(async () => {
    await onMountedRendererEvents(store);
    changeTheme();
    AutoUpdateRendererEvents();

    //set showDestination Modal to true
    showRouteModal.value = true;
});

onMounted(async () => {
    window.addEventListener("keydown", (e: KeyboardEvent) => {
        if (e.ctrlKey && e.key.toLowerCase() === "a") {
            e.preventDefault();
        }
    });

    // const savedRightSideWidth = await session.get("viewChapterRightSideBarWidth");
    // if (!savedRightSideWidth) {
    //     session.set("viewChapterRightSideBarWidth", 300);
    // }

    let sessionZoom = session.get("webFrameZoom");
    webFrame.setZoomFactor(sessionZoom ? sessionZoom : 1);
    store.state.frame.zoomLevel = sessionZoom ? sessionZoom : 1;

    let doc = document.getElementsByTagName("body")[0];
    if (dark.value) doc.classList.add("dark");

    ipcRenderer.invoke("getPrimaryColors").then((response: any) => {
        store.state.primaryColors = response;
    });

    //PrayerListIpcRenderer();

    setTimeout(() => {
        showAllContent.value = true;
    }, 200);

    
     //set showDestination Modal to true
     showRouteModal.value = true;
});

watch(dark, () => {
    changeTheme();
    changePrimaryColors();
    let doc = document.getElementsByTagName("body")[0];
    if (dark.value) doc.classList.add("dark");
    if (!dark.value) doc.classList.remove("dark");
});

watch(primaryColors, () => {
    changePrimaryColors();
});


watch(zoomLevel, () => {
    webFrame.setZoomFactor(zoomLevel.value);
});


//stores the Level
async function saveLevel(level: string){
    store.dispatch("changeProjectLevel", level);

    //close modal
    showLevelModal.value = false;

    //Navigate to stored Route to render the screen
    await router.push(store.state.route);
}

async function saveRoute(route: any){
    store.dispatch("changeRoute", route);

    //close modal
    showRouteModal.value = false;
    showLevelModal.value = true;
    
}

async function selectRoute(route: string) {
    //close modal
    showRouteModal.value = false;
    await router.push(route);
    
}
</script>

<template>
    <div>
        <NModal :show="showRouteModal">
            <NCard size="huge" aria-modal="true"  :bordered=false style="height: 100%; text-align: center; background-color: #FADF24;" title="Welcome to Crystal Teachcomp! Kindly select your destination.">   
                <div class="grid justify-items-center  grid-cols-2 gap-4">
                    <!-- <div
                        v-for="catalog in catalogs"
                        :key="catalog.title"
                        class="flex flex-row gap-10px p-20px border dark:border-gray-700 border-gray-300 items-center dark:hover:bg-gray-700 hover:bg-gray-300 catalog"
                        :style="{ backgroundColor: catalog.bgcolor }"
                        @click="selectInterest('/cataloglevels', catalog.slug)"
                    >
                        <div>
                            <img v-if="catalog.logo" :src="require(`@/assets/images/catalog_logo/${catalog.logo}`)" style="width: 168px; height: 168px"/>
                            <div v-if="catalog.icon" class="text-size-100px">
                                <RenderIcon :icon="catalog.icon" />
                            </div>
                        </div>
                        <div class="flex flex-col gap-10px justify-between w-[100%] pr-10px">
                            <div class="">
                                <h1 class="title-and-description font-700 text-size-27px pb-10px">{{ catalog.title }}</h1>
                                <p>{{ catalog.description }}</p>
                            </div>
                            <div >
                                <button class="px-15px py-5px bg-gray-800 rounded-lg hover:bg-[var(--primaryColor)] font-24px font-800 w-[100%] text-gray-200 game-btn">Start Test</button>
                            </div> 
                        </div>
                    </div> -->
                
                    <div
                        class="flex flex-col p-20px items-center teachcomp-destination"
                        @click="selectRoute('/selectlesson')"
                        style="width: 400px; height: 300px"
                    >
                        <div>
                            <img :src="require(`@/assets/images/catalog_logo/lesson.svg`)" style="width: 124px; height: 124px"/>
                            <!-- <div v-if="catalog.icon" class="text-size-100px">
                                <RenderIcon :icon="catalog.icon" />
                            </div> -->
                        </div>
                        <div class="flex flex-col justify-between w-[100%] pr-10px">
                            <div class="text-center">
                                <h2 class="title-and-description font-600 text-size-27px pb-10px">Lessons</h2>
                                <p>Take lessons in HTML, CSS, JavaScript, etc.</p>
                            </div>
                        </div>
                    </div>
                    <div
                        class="flex flex-col p-20px items-center teachcomp-destination"
                        @click="saveRoute('/home')"
                        style="width: 400px; height: 300px"
                    >
                        <div>
                            <img :src="require(`@/assets/images/catalog_logo/programming.svg`)" style="width: 124px; height: 124px"/>
                            
                            <!-- <div v-if="catalog.icon" class="text-size-100px">
                                <RenderIcon :icon="catalog.icon" />
                            </div> -->
                        </div>
                        <div class="flex flex-col justify-between w-[100%] pr-10px">
                            <div class="text-center">
                                <h2 class="title-and-description font-600 text-size-27px pb-10px">Projects</h2>
                                <p>Improve your skills in Creative and Web programming with hands-on projects.</p>
                            </div>
                        </div>
                    </div>
                    <div
                        class="flex flex-col p-20px items-center teachcomp-destination"
                        style="width: 400px; height: 300px"
                        @click="saveRoute('/assessment')"
                    >
                        <div>
                            <img :src="require(`@/assets/images/catalog_logo/test.svg`)" style="width: 124px; height: 124px"/>
                            <!-- <div v-if="catalog.icon" class="text-size-100px">
                                <RenderIcon :icon="catalog.icon" />
                            </div> -->
                        </div>
                        <div class="flex flex-col justify-between w-[100%] pr-10px">
                            <div class="text-center">
                                <h2 class="title-and-description font-600 text-size-27px pb-10px">Assessment</h2>
                                <p>Measure and level up your skills.</p>
                            </div>
                        </div>
                    </div>
                    <div
                        class="flex flex-col p-20px items-center teachcomp-destination"
                        style="width: 400px; height: 300px"
                        @click="selectRoute('/dictionary')"
                    >
                        <div>
                            <img :src="require(`@/assets/images/catalog_logo/dictionary.svg`)" style="width: 124px; height: 124px"/>
                            <!-- <div v-if="catalog.icon" class="text-size-100px">
                                <RenderIcon :icon="catalog.icon" />
                            </div> -->
                        </div>
                        <div class="flex flex-col justify-between w-[100%] pr-10px">
                            <div class="text-center">
                                <h2 class="title-and-description font-600 text-size-27px pb-10px">Dictionary</h2>
                                <p>Find the meaning of various computing terms.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </NCard>
        </NModal>
        <NModal :show="showLevelModal">
            <NCard size="huge" aria-modal="true"  :bordered=false style="height: 100%; text-align: center; background-color: #FADF24;" title="Kindly select your level!">   
                <div class="justify-items-center">    
                    <div class="flex flex-col justify-between w-[100%] h-[100%] mt-10px">
                        <div>
                            <button @click="saveLevel('beginner')" class="px-15px py-5px bg-white rounded-lg hover:bg-[var(--primaryColor)] font-24px font-800 w-[50%]">BEGINNER</button>
                        </div> 
                        <div >
                            <button @click="saveLevel('intermediate')" class="px-15px py-5px bg-white rounded-lg hover:bg-[var(--primaryColor)] font-24px font-800 w-[50%]">INTERMEDIATE</button>
                        </div> 
                        <div >
                            <button @click="saveLevel('advanced')" class="px-15px py-5px bg-white rounded-lg hover:bg-[var(--primaryColor)] font-24px font-800 w-[50%]">ADVANCED</button>
                        </div> 
                    </div>
                </div>
            </NCard>
        </NModal>
    </div>
    <NConfigProvider :theme-overrides="themeOverrides" :theme="dark ? darkTheme : null">
        <NDialogProvider>
            <NNotificationProvider>
                <NMessageProvider placement="bottom-right">
                    <div class="h-[100vh] w-[100%] dark:bg-gray-800 dark:text-gray-300 text-gray-700 bg-gray-50 flex flex-col">
                        <TitleBar />
                        <div
                            class="dark:bg-gray-800 dark:text-gray-300 text-gray-700 bg-gray-50 h-[100%] w-[100%] overflow-y-hidden opacity-0"
                            :class="{ 'opacity-100': showAllContent }"
                        >
                            <LeftSideMenuBar />
                            <MainView />
                        </div>
                    </div>
                </NMessageProvider>
            </NNotificationProvider>
        </NDialogProvider>
    </NConfigProvider>
</template>

<style lang="scss">
.teachcomp-destinations-parent {
    background-color: white;
}

.teachcomp-destination {
    border-radius: 45px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);
    transition: all 0.3s cubic-bezier(.25,.8,.25,1);
    background-color: #ffffff;
}

.teachcomp-destination:hover {
    box-shadow: 0 10px 20px rgba(0,0,0,0.25), 0 10px 10px rgba(0,0,0,0.22);
    background-color: #24FADF;
}

</style>
