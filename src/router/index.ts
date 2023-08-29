import { createRouter, createWebHashHistory, RouteRecordRaw } from "vue-router";
// import SermonPage from "@/views/pages/Sermons/Sermons.vue";
import HomePage from "@/views/pages/Home.vue";
import GamesRoute from "@/views/pages/Games/Route/GamesRoute";
import Directions from "@/views/pages/Directions.vue";
import AccountPage from "@/views/pages/Account/Account.vue";
import AboutPage from "@/views/pages/About.vue";
// import PrayerList from "@/views/pages/PrayerList.vue";
import Games from "@/views/pages/Games.vue";
import Donate from "@/views/pages/Donate.vue";
import ProjectOverview from "@/views/pages/ProjectOverview/ProjectOverview.vue";
import ProjectSteps from "@/views/pages/ProjectSteps/ProjectSteps.vue";
import CatalogLevels from "@/views/pages/CatalogLevels.vue";
import Catalog from "@/views/pages/Catalogs.vue";
import Classroom from "@/views/pages/Lesson/Lesson.vue";
import SelectLesson from "@/views/pages/Lesson/SelectLesson.vue";
import Dictionary from "@/views/pages/Pictionary/Pictionary.vue";


export const routes: Array<RouteRecordRaw> = [
    {
        path: "/",
        redirect: "/home",
    },
    {
        path: "/home",
        name: "HomePage",
        component: HomePage,
    },
    {
        path: "/catalogs",
        name: "Catalog",
        component: Catalog,
    },
    {
        path: "/cataloglevels",
        name: "CatalogLevels",
        component: CatalogLevels,
    },
    {
        path: "/classroom/lessons/:lessonid/",
        name: "Classroom",
        component: Classroom,
    },
    {
        path: "/selectlesson",
        name: "SelectLesson",
        component: SelectLesson,
    },
    {
        path: "/directions",
        name: "DirectionPage",
        component: Directions,
    },
    {
        path: "/account",
        name: "AccountPage",
        component: AccountPage,
    },
    {
        path: "/about",
        name: "AboutPage",
        component: AboutPage,
    },
    {
        path: "/assessment",
        component: Games,
        children: GamesRoute,
    },
    {
        path: "/donate",
        name: "Donate",
        component: Donate,
    },
    {
        path: "/dictionary",
        name: "Dictionary",
        component: Dictionary
    },
    {
        path: "/projectoverview/:projectid",
        component: ProjectOverview,
    },{
        path: "/projects/steps",
        component: ProjectSteps,
    }
];

const router = createRouter({
    history: createWebHashHistory(process.env.BASE_URL),
    routes,
});

export default router;
