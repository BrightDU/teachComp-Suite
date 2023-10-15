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
    projectId: 1,
    projectTitleColor: "#E6C905",
    projectTitle: "About-Me Webpage",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 1",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to create a simple 'About-Me' Webpage using HTML tags."
},{
    projectId: 2,
    projectTitleColor: "#E6C905",
    projectTitle: "Image Gallery",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 2",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to create a simple 'Image Gallery' App using HTML tags."
},{
    projectId: 3,
    projectTitleColor: "#E6C905",
    projectTitle: "HTML links",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 3",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to add a link to a web page using HTML."
},{
    projectId: 4,
    projectTitleColor: "#E6C905",
    projectTitle: "HTML Table",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 4",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to create a table using HTML."
},{
    projectId: 5,
    projectTitleColor: "#E6C905",
    projectTitle: "My Favorite Toys List (Unordered List)",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 5",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to an Unordered list of your favourite toys using HTML."
},{
    projectId: 6,
    projectTitleColor: "#E6C905",
    projectTitle: "My Friend's List (Ordered List)",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 6",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to create an Ordered list of your friends using HTML."
},{
    projectId: 7,
    projectTitleColor: "#E6C905",
    projectTitle: "Registration Form",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 7",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to create a Registration Form using HTML."
},{
    projectId: 8,
    projectTitleColor: "#E6C905",
    projectTitle: "Survey Form",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 8",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to create a Survey Form using HTML."
},{
    projectId: 9,
    projectTitleColor: "#E6C905",
    projectTitle: "Country Dropdown Selector",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 9",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to create a Country Dropdown selector using HTML."
},{
    projectId: 10,
    projectTitleColor: "#E6C905",
    projectTitle: "Feedback form",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 10",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to create a feedback form using the HTML textarea tag."
},{
    projectId: 11,
    projectTitleColor: "#E6C905",
    projectTitle: "Style your About-Me Webpage",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 11",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to style the fonts and text of a web page with CSS."
},{
    projectId: 12,
    projectTitleColor: "#E6C905",
    projectTitle: "Style your Image Gallery",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 12",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to style an image gallery with CSS."
},{
    projectId: 13,
    projectTitleColor: "#E6C905",
    projectTitle: "Decorate your link",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 13",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to CSS to decorate a link."
},{
    projectId: 14,
    projectTitleColor: "#E6C905",
    projectTitle: "Style your Table",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 14",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to style a Table with CSS."
},{
    projectId: 15,
    projectTitleColor: "#E6C905",
    projectTitle: "Style your favorite toys list.",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 15",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to style a list of items with CSS."
},{
    projectId: 16,
    projectTitleColor: "#E6C905",
    projectTitle: "Style your Registration Form",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 16",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to style form inputs with CSS."
},{
    projectId: 17,
    projectTitleColor: "#E6C905",
    projectTitle: "Style your Survey Form",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 17",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to style a form radio and check boxes with CSS."
},{
    projectId: 18,
    projectTitleColor: "#E6C905",
    projectTitle: "Style your Dropdown Selector",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 18",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to style an HTML option select with CSS."
},{
    projectId: 19,
    projectTitleColor: "#E6C905",
    projectTitle: "Style your Feedback Form",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 19",
    projectHeroImage: "Triangle-thumbnail.png",
    projectDescription: "Learn how to style a form textarea with CSS."
},
{
    projectId: 20, 
    projectTitleColor: "#E6C905",
    projectTitle: "Triangle",
    projectCategory: "web-programming",
    projectLevel: "intermediate",
    projectDay: "Day 1",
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
    projectId: 4,
    projectTitleColor: "#E6C905",
    projectTitle: "Hamburger",
    projectCategory: "creative-programming",
    projectLevel: "advanced",
    projectDay: "Day 3",
    projectHeroImage: "Hamburger-thumbnail.png",
    projectDescription: "Learn how to create a Hamburger using HTML5 Canvas and JavaScript."
},
{
    projectId: 20,
    projectTitleColor: "#E6C905",
    projectTitle: "H-Tags",
    projectCategory: "web-programming",
    projectLevel: "beginner",
    projectDay: "Day 20",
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
