<script lang="ts" setup>
    import { NEmpty } from "naive-ui";
    import { useRouter } from "vue-router";
    import { ApplicationWeb } from "@vicons/carbon";
    // import RenderIcon from "@/components/RenderIcon/RenderIcon.vue";
    import { reactive } from "vue";
    
    const router = useRouter();
    const lessons: Array<any> = [
        {
            id: 1,
            title: "What is HTML ?",
            interest: "web-programming",
            icon: ApplicationWeb,
            path: "/classroom",
            description: "",
        },
        {
            id: 2,
            title: "HTML Editor",
            interest: "web-programming",
            icon: ApplicationWeb,
            path: "/classroom",
            description: "",
        },
        {
            id: 3,
            title: "HTML Structure",
            interest: "web-programming",
            icon: ApplicationWeb,
            path: "/classroom",
            description: "",
        },
        {
            id: 4,
            title: "HTML Elements",
            interest: "web-programming",
            icon: ApplicationWeb,
            path: "/classroom",
            description: "",
        },
        {
            id: 5,
            title: "HTML Attributes",
            interest: "web-programming",
            icon: ApplicationWeb,
            path: "/classroom",
            description: "",
        },
        {
            id: 6,
            title: "ARIA(Accessible Rich Internet Application)",
            interest: "web-programming",
            icon: ApplicationWeb,
            path: "/classroom",
            description: "",
        },
        {
            id: 7,
            title: "HTML Career Paths",
            interest: "web-programming",
            icon: ApplicationWeb,
            path: "/classroom",
            description: "",
        },
        {
            id: 8,
            title: "What is CSS ?",
            interest: "web-programming",
            icon: ApplicationWeb,
            path: "/classroom",
            description: "",
        },
        {
            id: 9,
            title: "CSS Ruleset",
            interest: "web-programming",
            icon: ApplicationWeb,
            path: "/classroom",
            description: "",
        },
        {
            id: 10,
            title: "CSS Attributes and Selectors",
            interest: "web-programming",
            icon: ApplicationWeb,
            path: "/classroom",
            description: "",
        },
        {
            id: 11,
            title: "CSS Universal Selector ",
            interest: "web-programming",
            icon: ApplicationWeb,
            path: "/classroom",
            description: "",
        }
    ];
    
    const selectGame = (path: string) => {
        //localStorage.setItem("pathRoute", path);
        router.push(path);
    };

    // const goBack = () => {
    //     router.go(-1);
    // };
    </script>
    
    <template>
        <div v-if="lessons" class="games-selection gap-20px">
            <div
                v-for="lesson in lessons"
                :key="lesson.title"
                @click="selectGame(`/classroom/lessons/${lesson.id}`)"
                class="flex flex-row gap-10px p-20px border dark:border-gray-700 border-gray-300 rounded-lg items-center dark:hover:bg-gray-700 hover:bg-gray-300 select-none"
            >
                <!-- <div>
                    <img v-if="lesson.logo" :src="require(`@/assets/images/catalog_logo/${lesson.logo}`)" />
                    <div v-if="lesson.icon" class="text-size-100px">
                        <RenderIcon :icon="lesson.icon" />
                    </div>
                </div> -->
                <div  class="flex flex-col gap-10px justify-between w-[100%] h-[100%] pr-10px">
                    <div>
                        <h4 class="font-300 text-size-21px pb-10px">{{ lesson.id + " - " + lesson.title }}</h4>
                        <!-- <p>{{ lesson.description }}</p> -->
                    </div>
                </div>
            </div>
        </div>
        <div v-else class="max-w-500px w-[100%] mx-auto pt-50px">
            <NEmpty> Games Are Still Being Developed. When its done, it will be added here. </NEmpty>
        </div>
    </template>
    
    <style lang="postcss">
    .games-selection {
        display: grid;
        grid-template-columns: 100%;
    }
    
    @media only screen and (min-width: 746px) {
        .games-selection {
            grid-template-columns: 47.5% 47.5%;
        }
    }
    
    @media only screen and (min-width: 1345px) {
        .games-selection {
            grid-template-columns: 1fr 1fr 1fr;
        }
    }
    
    @media only screen and (min-width: 1642px) {
        .games-selection {
            grid-template-columns: 1fr 1fr 1fr 1fr;
        }
    }
    .game-btn {
        border-radius: 60px;
    }
    </style>
    