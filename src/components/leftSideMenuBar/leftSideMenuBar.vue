<script lang="ts" setup>
import { computed, onMounted, ref } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
import { NIcon } from "naive-ui";
import Home from "@vicons/carbon/Home";
import Book from "@vicons/carbon/Book";
import NotebookReference from "@vicons/carbon/NotebookReference";
import ExamMode from "@vicons/carbon/ExamMode";
import ListDropdown from "@vicons/carbon/ListDropdown";
// import LocationHeart from "@vicons/carbon/LocationHeart";
// import Help from "@vicons/carbon/Help";
// import UserAvatar from "@vicons/carbon/UserAvatar";
import Settings from "@vicons/carbon/Settings";

const store = useStore();
const router = useRouter();
const pathSelected = ref("");
const showUnRoutePage = computed(() => store.state.showUnRoutePage);

async function selectRoute(path: string) {
    store.state.showUnRoutePage = "false";
    pathSelected.value = path;
    localStorage.setItem("pathSelected", path);
    localStorage.setItem("UnRoutePageSelected", "false");
    await router.push(path);
}

function selectUnRoutedPage(name: string) {
    store.state.showUnRoutePage = name;
    localStorage.setItem("UnRoutePageSelected", name);
}

onMounted(() => {
    const IsSelectedUnRoutePage = localStorage.getItem("UnRoutePageSelected");
    if (IsSelectedUnRoutePage && IsSelectedUnRoutePage != "false") {
        store.state.showUnRoutePage = IsSelectedUnRoutePage;
    } else {
        let pathSelectedSaved = localStorage.getItem("pathSelected");
        if (pathSelectedSaved) {
            selectRoute(pathSelectedSaved);
        }
    }
});
</script>

<!--<template>
      <div class="menu-bar-icons h-[100%] flex flex-col justify-between z-50">
            <div class="flex flex-row  gap-40px dark:bg-gray-800 dark:text-gray-300 leftsidebar-icons-parent">
            <div class="icon-item" :class="{ 'active-menu-bar-item': showUnRoutePage == 'projects' }" @click="selectUnRoutedPage('projects')">
                <NIcon :size="25">
                    <Home />
                </NIcon>
                <div class="tooltip-modified">Home</div>
            </div>
            <div class="icon-item" :class="{ 'active-menu-bar-item': pathSelected === '/selectlesson' && showUnRoutePage == `false` }" @click="selectRoute('/selectlesson')">
                <NIcon :size="25">
                    <Book />
                </NIcon>
                <div class="tooltip-modified">Lessons</div>
            </div>
            <div class="icon-item" :class="{ 'active-menu-bar-item': pathSelected === '/games' && showUnRoutePage == `false` }" @click="selectRoute('/games')">
                <NIcon :size="25">
                    <ExamMode />
                </NIcon>
                <div class="tooltip-modified">Assessment</div>
            </div>
            <div class="icon-item" :class="{ 'active-menu-bar-item': pathSelected === '/dictionary' && showUnRoutePage == `false` }" @click="selectRoute('/pictionary')">
                <NIcon :size="25">
                    <NotebookReference />
                </NIcon>
                <div class="tooltip-modified">Dictionary</div>
            </div>
        </div>
        <div class="flex flex-col justify-center items-center gap-10px"> -->
            <!-- <div class="icon-item heart-donate" :class="{ 'active-menu-bar-item': $route.path === '/donate' && showUnRoutePage == `false` }" @click="selectRoute('/donate')">
                <NIcon :size="25">
                    <LocationHeart />
                </NIcon>
                <div class="tooltip">Donate / Support</div>
            </div> -->
            <!-- <div class="icon-item heart-donate" :class="{ 'active-menu-bar-item': $route.path === '/about' && showUnRoutePage == `false` }" @click="selectRoute('/about')">
                <NIcon :size="25">
                    <Help />
                </NIcon>
                <div class="tooltip">About</div>
            </div> -->

            <!--
            <div class="icon-item" :class="{ 'active-menu-bar-item': $route.path === '/account' && showUnRoutePage == `false` }" @click="selectRoute('/account')">
                <NIcon :size="25">
                    <UserAvatar />
                </NIcon>
                <div class="tooltip">Your Account</div>
            </div> -->
            <!-- <div class="icon-item" :class="{ 'active-menu-bar-item': $route.path === '/settings' && showUnRoutePage == `false` }" @click="store.state.showSettings = true">
                <NIcon :size="25">
                    <Settings />
                </NIcon>
                <div class="tooltip">Settings</div>
            </div>
        </div>
    </div> 
</template>-->

<style lang="postcss">
/* .leftsidebar-icons-parent {
    background-color: #FADF24;
    width: 80px;
    
}  */

/* 
.menu-bar-icons {
 
    background-color: #FADF24;  

    @apply fixed h-[100%] top-14 left-5 py-60px text-center;

    .icon-item {
        @apply flex flex-col justify-center items-center !w-[30px] !h-[30px] cursor-pointer text-size-18px dark:text-gray-400 text-gray-600 duration-100 ml-5px;

        .bx,
        span {
            @apply transform scale-110 duration-100  relative;
        }

        svg {
            @apply transform scale-100;
        }

        .tooltip {
            @apply invisible absolute left-40px dark:text-cool-gray-300 text-gray-700 px-[7px] py-[5px] rounded-md text-size-[15px] whitespace-nowrap opacity-0 duration-150 select-none;
            box-shadow: 2px 3px 4px rgba(0, 0, 0, 0.481);
        }

        .tooltip-modified {
            @apply text-size-[14px];
            text-align: center;
        }

        &:hover {
            @apply dark:text-gray-300 text-gray-800;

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
            @apply dark:text-gray-900 text-gray-50 bg-[var(--primaryColor)] rounded-md duration-100;

            .bx {
                @apply scale-125;
            }

            &:hover {
                @apply dark:text-gray-900 text-gray-50;
            }
        }
    }
} */
</style>
