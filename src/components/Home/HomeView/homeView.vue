<script lang="ts" setup>
import { ref } from "vue";
import { useStore } from "vuex";
import Project from "@/components/Project/Project.vue";

const store = useStore();
const selectedOption = ref("");


// function clickPointer(action: string) {
//     let chapterCount = action === "next" ? bibleStore.value.chapterSelected + 1 : bibleStore.value.chapterSelected - 1;
//     bibleStore.value.chapterSelected = chapterCount < 1 ? 1 : chapterCount > bibleStore.value.bookSelectedChapterCount ? bibleStore.value.bookSelectedChapterCount : chapterCount;
//     store.dispatch("getBookInChapter", { bible: bibleStore.value.bible, book: bibleStore.value.bookSelected, chapter: bibleStore.value.chapterSelected });
// }
// onMounted(async () => {
  
//     setTimeout(() => {
//         const scrollTop = session.get("viewChapterVerseScrollTop");
        // if (viewChapterVerseElement) viewChapterVerseElement.scrollTop = scrollTop ? scrollTop : 0;
//     }, 300);
// });

const projectDetails: Array<any> = [
{
    projectId: "1",
    projectTitleColor: "#E6C905",
    projectTitle: "Triangle",
    projectCategory: "web-programming",
    projectLevel: "intermediate",
    projectDay: "Day 2",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to create a Triangle shape using HTML5 Canvas and JavaScript."
},
// {
//     projectId: "2",
//     projectTitleColor: "#C905E6",
//     projectTitle: "Code a Square",
//     projectCategory: "web-programming",
//     projectLevel: "intermediate",
//     projectHeroImage: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg",
//     projectDescription: "Learn how to create a Square shape using HTML5 Canvas and JavaScript."
// },
// {
//     projectId: "3",
//     projectTitleColor: "#C905E6",
//     projectTitle: "Code a Circle",
//     projectCategory: "web-programming",
//     projectLevel: "advanced",
//     projectHeroImage: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/circle-thumbnail_ietzlk.svg",
//     projectDescription: "Learn how to create a Circle shape using HTML5 Canvas and JavaScript."
// }, 
{
    projectId: "4",
    projectTitleColor: "#E6C905",
    projectTitle: "Hamburger",
    projectCategory: "creative-programming",
    projectLevel: "advanced",
    projectDay: "Day 3",
    projectHeroImage: "Hamburger-thumbnail.png",
    projectDescription: "Learn how to create a Hamburger using HTML5 Canvas and JavaScript."
},
{
    projectId: "5",
    projectTitleColor: "#E6C905",
    projectTitle: "H-Tags",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 1",
    projectHeroImage: "H-Tags-thumbnail.png",
    projectDescription: "Learn how to use the H tags to create a heading and subheading."
}
// {
//     projectId: "6",
//     projectTitleColor: "#C905E6",
//     projectTitle: "Analog Clock",
//     projectCategory: "web-programming",
//     projectLevel: "intermediate",
//     projectHeroImage: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_140,w_281/v1660078076/TeachComp/clock_foq1tc.png",
//     projectDescription: "A exiciting clock application developed using Html, css and Javascript."
// },
// {
//     projectId: "7",
//     projectTitleColor: "#E6C905",
//     projectTitle: "Animated Bouncing Ball",
//     projectCategory: "web-programming",
//     projectLevel: "beginner",
//     projectHeroImage: "bouncing-ball.png",
//     projectDescription: "Learn CSS animation, by creating an animated bouncing ball."
// },
// {
//     projectId: "8",
//     projectTitleColor: "#E6C905",
//     projectTitle: "Card Component",
//     projectCategory: "web-programming",
//     projectLevel: "beginner",
//     projectHeroImage: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_140,w_281/v1660078080/TeachComp/card-component_rhinbe.png",
//     projectDescription: "A simple Personal Information Card Component using HTML and CSS."
// },
// {
//     projectId: "9",
//     projectTitleColor: "#05E6C9",
//     projectTitle: "Cake",
//     projectCategory: "web-programming",
//     projectLevel: "advanced",
//     projectHeroImage: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_140,w_281/v1660078073/TeachComp/cake_hhaj5o.png",
//     projectDescription: "Learn how to make a cake with HTML and CSS."
// },
// {
//     projectId: "10",
//     projectTitleColor: "#05E6C9",
//     projectTitle: "School Bus Project",
//     projectCategory: "web-programming",
//     projectLevel: "advanced",
//     projectHeroImage: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_140,w_281/v1660078073/TeachComp/car_ckh80t.png",
//     projectDescription: "A school bus, developed using HTML, CSS and Javascript."
// },
// {
//     projectId: "11",
//     projectTitleColor: "#05E6C9",
//     projectTitle: "Greeter App",
//     projectCategory: "web-programming",
//     projectLevel: "beginners",
//     projectHeroImage: "greeter-banner.png",
//     projectDescription: "A simple greeter app with HTML, CSS, and Javascript"
// }
]


//const projectsByInterestAndLevel = projectDetails.filter((val, index) => interestSelected === val.projectCategory && levelSelected === val.projectLevel);

// watch(selectedOption.value, () => {
//     handleOptionChange();
// });

function handleOptionChange(){
    store.dispatch("changeProjectLevel", selectedOption);
}
</script>

<template>
        <div class="h-[100%] flex flex-col w-[100%] relative">
            <div class="flex flex-col w-[100%] text-center">
                <h1>FILTER:</h1>
                <div class="flex justify-center items-center mt-15px" style="">
                    <label class="pr-3" for="selectOption">Levels:</label>
                    <select id="selectOption" v-model="selectedOption" @change="handleOptionChange" class="rounded-lg p-2 border-2 border-gray-300 focus:ring focus:ring-yellow-300">
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                    </select>
                </div>
            </div>
        </div>
        <div class="project-region h-[100%]">
            <div v-for="(details, index) in projectDetails" :key="index">
                <div v-if="details.projectLevel === store.state.projectLevel">
                    <Project 
                        :projectId="details.projectId"
                        :projectTitleColor="details.projectTitleColor"  
                        :projectTitle="details.projectTitle" 
                        :projectCategory="details.projectCategory"
                        :projectDay="details.projectDay" 
                        :projectHeroImage="details.projectHeroImage" 
                        :projectDescription="details.projectDescription" 
                    />
                </div>
                <div>
                <!-- <NEmpty>There are currently no projects in this category, but our team is working on it. Projects will be available soon!</NEmpty> -->
                </div>
                
            </div>
        </div>
        <!-- <div>
            <div class="absolute right-30px top-[50%] text-size-30px z-50">
                <div class="view-chapter-arrow-pointer" @click="clickPointer('next')">
                    <NIcon>
                        <ArrowRight />
                    </NIcon>
                </div>
            </div>
        </div>  -->
</template>

<style lang="postcss">
/* .view-chapter-arrow-pointer {
    @apply opacity-30 hover:opacity-95 hover:text-[var(--primaryColor)] cursor-pointer duration-150;
} */

.search-project-input {
    border-radius: 30px;
}


.project-region {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    align-content: center;
    gap: 20px;
}
</style>
