<script lang="ts" setup>
import { ref } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
import { NIcon } from "naive-ui";
import Home from "@vicons/carbon/Home";
import Book from "@vicons/carbon/Book";
import NotebookReference from "@vicons/carbon/NotebookReference";
import ExamMode from "@vicons/carbon/ExamMode";
import AutoUpdaterConfirmation from "./AutoUpdateConfirmation/AutoUpdateConfirmation.vue";
import WindowResizeOptions from "./WindowResizeOptions/WindowResizeOptions.vue";
import FeedBack from "./Feedback/Feedback.vue";
import  AccessiblityFeatures from "../AccessibilityFeatures/AccessibilityFeatures.vue";


const store = useStore();
const router = useRouter();
const pathSelected = ref("");

async function selectRoute(path: string) {
    store.state.showUnRoutePage = "false";
    pathSelected.value = path;
    // localStorage.setItem("pathSelected", path);
    // localStorage.setItem("UnRoutePageSelected", "false");
    await router.push(path);
}


</script>

<template>
    <header
        id="titlebar"
        class=" dark:bg-gray-800 dark:text-gray-300 text-gray-800 bg-[#FADF24] flex w-[100%] whitespace-nowrap h-[var(--header-height)] items-center select-none"
    >
        <div class="flex items-center gap-9px  h-[100%]">
            <div class="pl-10px w-48px">
                <img src="@/assets/logo.png" alt="Icon Logo" title="Teachcomp Logo" />
            </div>
            <div class="text-size-[12px] font-700 flex gap-9px items-center">
            <span> {{ $t("title") }} </span>
            </div>
        </div>

        <div class="menu-bar-icons z-50">
            <div class="flex pl-55 gap-60px dark:bg-gray-800 dark:text-gray-300">
                <div class="icon-item" :class="{ 'active-menu-bar-item': pathSelected === '/home'}" @click="selectRoute('/home')">
                    <NIcon :size="25">
                        <Home />
                    </NIcon>
                    <div class="tooltip-modified">Home</div>
                </div>
                <div class="icon-item" :class="{ 'active-menu-bar-item': pathSelected === '/selectlesson'}" @click="selectRoute('/selectlesson')">
                    <NIcon :size="25">
                        <Book />
                    </NIcon>
                    <div class="tooltip-modified">Lessons</div>
                </div>
                <div class="icon-item" :class="{ 'active-menu-bar-item': pathSelected === '/assessment'}" @click="selectRoute('/assessment')">
                    <NIcon :size="25">
                        <ExamMode />
                    </NIcon>
                    <div class="tooltip-modified">Assessment</div>
                </div>
                <div class="icon-item" :class="{ 'active-menu-bar-item': pathSelected === '/dictionary'}" @click="selectRoute('/dictionary')">
                    <NIcon :size="25">
                        <NotebookReference />
                    </NIcon>
                    <div class="tooltip-modified">Dictionary</div>
                </div>
            </div>
        </div>
        
        <div id="drag-region" class="w-[100%] p-[10px]" style="cursor: move"></div>
        <div class="mx-10px h-[100%]">
            <AutoUpdaterConfirmation />
        </div>
        <div class="text-size-[12px] font-700 flex gap-9px items-center  justify-end">
            <AccessiblityFeatures />
        </div>
        <div class="text-size-[12px] font-700 flex gap-10px items-center justify-end">
            <FeedBack />
        </div>
        <WindowResizeOptions /> 
    </header>
</template>

<style lang="postcss">

.menu-bar-icons {
 @apply top-0 items-center;

 .icon-item {
     @apply flex flex-col justify-center items-center !w-[30px] !h-[30px] cursor-pointer text-size-18px dark:text-gray-400 text-gray-600 duration-100 ml-5px;

     .bx,
     span {
         @apply transform scale-110 duration-100  relative;
     }

     svg {
         @apply transform scale-100;
     }

     /* .tooltip {
         @apply invisible absolute left-40px dark:text-cool-gray-300 text-gray-700 px-[7px] py-[5px] rounded-md text-size-[15px] whitespace-nowrap opacity-0 duration-150 select-none;
         box-shadow: 2px 3px 4px rgba(0, 0, 0, 0.481);
     } */

     .tooltip-modified {
         @apply text-size-[14px];
         text-align: center;
     }

     &:hover {
         @apply dark:text-[#FADF24] text-gray-50;

         .bx,
         span {
             @apply scale-125;
         }

         svg {
             @apply transform scale-110;
         }

         .tooltip {
             @apply dark:bg-gray-800 bg-gray-100 dark:opacity-100 opacity-90;
             visibility: visible;
             z-index: 99999;
         }
     }

     &.active-menu-bar-item {
         @apply dark:text-[#05E6C9] text-[#028D7A] rounded-md duration-100;

         .bx {
             @apply scale-125;
         }

         &:hover {
             @apply dark:text-[#FADF24] text-gray-50;
         }

     }
 }
}

#drag-region {
    -webkit-app-region: drag;
}

#minimizeButton,
#maximizeButton,
#closeButton {
    -webkit-app-region: no-drag;
    cursor: pointer !important;
}
</style>
