<script lang="ts" setup>
    import { NEmpty } from "naive-ui";
    import { useRouter } from "vue-router";
    import { ApplicationWeb } from "@vicons/carbon";
    import RenderIcon from "@/components/RenderIcon/RenderIcon.vue";
    
    const router = useRouter();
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
        {
            title: "Computer Animation",
            slug: "computer-animation",
            path: "/catalogs/animation",
            description: "Learn 2D and 3D Animation",
            logo: "animation.svg",
            bgcolor: ""
        },
        {
            title: "Music Technology",
            slug: "music-technology",
            path: "/catalogs/music",
            description: "Learn to Music Technology",
            logo: "music.svg",
            bgcolor: ""
        },
        {
            title: "Pictionary",
            slug: "pictionary",
            path: "/catalogs/pictionary",
            description: "Find and see the meaning and pictures of various computing tools and devices.",
            logo: "glossary.svg",
            bgcolor: ""
        },
        {
            title: "Unplugged",
            slug: "unplugged",
            path: "/catalogs/unplugged",
            description: "Learn to do computing away from the computer.",
            logo: "glossary.svg",
            bgcolor: ""
        },
        
    ];
    async function selectInterest(path: string, title: string) {
       localStorage.setItem("interest-selected", title);
       await router.push(path);
        //alert("testing");
    }

    async function goToClassroom(path: string){
        await router.push(path);
    }

    </script>
    
    <template>
        <div style="display: flex; justify-content: right;">
            <button @click="goToClassroom('/selectlesson')" class="btn" style="margin: 45px 0 45px 0; background-color: #FADF24; color: #121212; height: 60px; width: 260px;">Go To Classroom</button>
        </div>
        <div class="flex">
            <h1 class="" style="justify-content: center;">Welcome to Teachcomp!, kindly select your interest.</h1>
        </div>
        <div v-if="catalogs" class="catalogs-selection gap-20px" >
            <div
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
                    <!-- <div >
                        <button class="px-15px py-5px bg-gray-800 rounded-lg hover:bg-[var(--primaryColor)] font-24px font-800 w-[100%] text-gray-200 game-btn">Start Test</button>
                    </div> -->
                </div>
            </div>
        </div>
        <div v-else class="max-w-500px w-[100%] mx-auto pt-50px">
            <NEmpty> More Interests/Catalogs will be added here, when its done. </NEmpty>
        </div>
    </template>
    
    <style lang="postcss">
    .catalogs-selection {
        display: grid;
        grid-template-columns: 1fr 1fr;
        
    }

    .catalog {
        border-radius: 25px;
    }
    
    .title-and-description {
        justify-content: center;
        align-items: center;
    }

    @media only screen and (min-width: 746px) {
        .catalogs-selection {
            grid-template-columns: 47.5% 47.5%;
        }
    }
    
    @media only screen and (min-width: 1345px) {
        .catalogs-selection {
            grid-template-columns: 1fr 1fr 1fr;
        }
    }
    
    @media only screen and (min-width: 1642px) {
        .catalogs-selection {
            grid-template-columns: 1fr 1fr 1fr 1fr;
        }
    }
    .game-btn {
        border-radius: 60px;
    }
    </style>
    