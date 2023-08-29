-<!-- <script lang="ts" setup>
//import ProjectLessonChip from "@/components/ProjectLessonChips/ProjectLessonChip.vue";
import ProjectLessonSteps from "@/components/ProjectLessons/ProjectLesson.vue";
//import ProjectOverviewDescription from "@/components/ProjectOverviewDescription/ProjectOverviewDescription.vue";
//import { NTabs, NTabPane } from "naive-ui";
import { reactive, computed, ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { NCode, NCard } from "naive-ui";
import javascript  from 'highlight.js/lib/languages/javascript';
import html  from 'highlight.js/lib/languages/javascript';
import hljs from 'highlight.js/lib/core';
//import GameButton from "@/views/pages/Games/GameComponents/GameButton.vue";
//import { ipcRenderer } from "electron";

const activeCard = ref(0);
const route = useRoute();
const lessonChipId = route.params.lessonChipId;
const options: Record<string, unknown> | any = reactive({
    flipCards: [],
});

const getSteps = async () => {
    //<== create a variable here to get a looped copy of the lesson steps only.
    // await ipcRenderer.invoke("getFlipCard").then((flipCardObjects: any) => {
        // if (flipCardObjects) {
        //     const flipCards = Object.entries(flipCardObjects);
        //     for (const [key, value] of flipCards) {
        //         let v: any = value;
        //         options.flipCards.push({
        //             ...v,
        //             ...{ key: key },
        //         });
        //     }
        // }
    // });
};

onMounted(() => {
    getSteps();
});


const projectLessons = reactive([{
    lessonId: "1",
    lessonTechnologies: [
        "HTML",
        "CSS"
    ],
    lessonNote: "We will build the calculator interface one after the other, starting with the outer elements.",
    stages: [
        "Creating Application Interface",
        "Creating Application Logic",
        "Testing Application",
        "Creating Application Database",
        "Deploying Application"
    ],
    steps: [{
        stepNo: 1,
        componentName: "Caption",
        status: "process",
        stepDescription: "Type the provided codes below into their respective #TODO sections of the index.html file in the Sign-Up starter folder.",
        stepHtmlDescription: "We would use the <form>, <input>, <button>, <span>, <h1> and <a> elements to Create the Application Interface.",
        stepHtmlSourceCode: `
            function sleep (ms = 1000) {
            return new Promise(resolve => setTimeout(resolve, ms))
        }
        `,
        stepHtmlSourceCodeScreenShot: "https://res.cloudinary.com/cprojects/image/upload/v1660624821/TeachComp/sign-up-form-wireframe_mnwjnv.png",
        },{
        stepNo: 2,
        componentName: "Input one",
        status: "process",
        stepDescription: "",
        stepCssDescription: "We would use the background-color, font-size, margin, box-shadow, and padding css properties to style the Application interface.",
        stepCssSourceCode: `
            body {
                width: 100%;
                height: 100%;
                background-color: #30d5c8;
                display: flex;
                justify-content: center;
                
            }
            .user-input, .email-input, .password-input {
                width: 428px;
                height: 40px;
                border-radius: 45px;
                margin-top: 20px;
                margin-bottom: 30px;
                padding-left: 15px;
            }
            .btn {
                background-color: #E6C905;
                width: 450px;
                height: 60px;
                border-radius: 45px;
                margin-top: 20px;
                margin-bottom: 30px;
                padding: 5px;
                box-shadow: 0px 6.01091px 10.0182px rgba(0, 0, 0, 0.25);
                font-size: 30px;
            }
        }`,
        stepCssSourceCodeScreenShot: "https://res.cloudinary.com/cprojects/image/upload/v1660624821/TeachComp/sign-up-form-wireframe_mnwjnv.png",
        },{
        stepNo: 3,
        componentName: "Input two",
        status: "process",
        stepDescription: "",
        stepJsDescription: "We would use the background-color, font-size, margin, box-shadow, and padding css properties to style the Application interface.",
        stepJsSourceCode: `function sleep (ms = 1000) {
            return new Promise(resolve => setTimeout(resolve, ms))
        }`,
        stepJsSourceCodeScreenShot: "https://res.cloudinary.com/cprojects/image/upload/v1660624821/TeachComp/sign-up-form-wireframe_mnwjnv.png",
        }
    ]
}]);

//for progressing to the next step
// const nextStep = () => {
//     // showAnswer.value = false;
//     const activeCount = activeStep.value + 1;
//     const stepsLength = projectWireframeComponents.value.map(val => val.steps).length;
//     activeStep.value =  stepsLength === activeCount ? stepsLength : activeCount;
// };

//for progressing to the previous step
// const previousStep = () => {
//     // showAnswer.value = false;
//     activeStep.value = activeStep.value === 0 ? 0 : activeStep.value - 1;
// };

const steps = projectLessons.map(val => val.steps[0]);

const nextCard = () => {
    // showAnswer.value = false;
    const activeCount = activeCard.value + 1;
    activeCard.value = steps.length === activeCount ? steps.length - 1 : activeCount;
};
const previousCard = () => {
    // showAnswer.value = false;
    activeCard.value = activeCard.value === 0 ? 0 : activeCard.value - 1;
};

//All project Lessons
//const allProjectLessons = computed(() => projectLessons.filter((value) => value.lessonId == lessonChipId).map(val => val));
//components on the wireframe
//const projectWireframeComponents = computed(() => projectLessons.filter((value) => value.lessonId == lessonChipId).map(val => val.lessonWireframeComponents[0]));
//Technologies used in the lesson
//const projectLessonTechnologies = computed(() => projectLessons.filter((value) => value.lessonId == lessonChipId).map(val => val.lessonTechnologies));


hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('html', html);
</script>

<template>



 <div :class="{ active: activeStep === index, left: index < activeStep, right: index > activeStep }" class="lesson-steps-container">   
        <div class="lesson-steps-header"><span>Lesson {{ lesson.lessonId }}</span><span> : </span><span>{{ lesson.lessonHeaderTitle }}</span> <span>{{ lesson.lessonWireframeComponents.map(value => value.componentName)}}</span></div>
        <div name="" class="Lessons">  
            <div class="lessonStepNote lesson-step-code-snippet">
                <p>{{ lesson.lessonNote }}</p>
            </div> 
            <div :key="index" class="code-wrapper">
                <div class="">
                    <div class="code ">
                        <h4>{{ compo.stepDescription }}</h4>
                        <h4>{{ `Step ${compo.stepNo} : ${compo.stepHtmlDescription} `}}</h4>
                        <NCode 
                            :code="compo.stepHtmlSourceCode"
                            language="html"
                            :hljs="hljs"
                            :word-wrap="true"
                        />
                    </div>
                </div>
            </div>
        </div>
        <div class="navigation flex py-20px items-center gap-10px">
                <button class="bg-gray-500 hover:bg-gray-600 text-gray-50 btn" @click="previousStep()"> Previous </button>
                <div>{{ step.steps.length > 0 ? activeStep + 1 : 0 }}/ {{ step.steps.length }}</div>
                <button class="bg-gray-500 hover:bg-gray-600 text-gray-50 btn" @click="nextStep()"> Next </button>
        </div>
    </div> 
     <div title="Step Wireframe Image"  class="lessons-steps-tab-header-image" :style="{ backgroundImage: `url(${lesson.lessonWireframeImg})` }"></div>-->
     <script lang="ts" setup>
     import { computed, reactive, ref } from "vue";
     import GameButton from "@/views/pages/Games/GameComponents/GameButton.vue";
     import { useStore } from "vuex";
     import { useRouter } from "vue-router";
     import Desktop from "@/components/devices/Desktop/desktop.vue";
     
     // import { NModal, NCard, NInput, NPopconfirm } from "naive-ui";
     import { NCode, NModal, NCard } from "naive-ui";
     // import javascript  from 'highlight.js/lib/languages/javascript';
     // import html  from 'highlight.js/lib/languages/javascript';
     import hljs from 'highlight.js/lib/core';
     
     
     const ProjectLessonSteps: Array<any> = [
         {
             stepId: "1",
             stepTechnologies: [
                 "HTML",
                 "CSS"
             ],
             stepNote: "We will build the calculator interface one after the other, starting with the outer elements.",
             stages: [
                 "Creating Application Interface",
                 "Creating Application Logic",
                 "Testing Application",
                 "Creating Application Database",
                 "Deploying Application"
             ],
             generalInstruction: "Type the provided codes below into their respective #TODO sections of the index.html, index.css, and index.js files in the Sign-Up starter folder.We would use the <form>, <input>, <button>, <span>, <h1> and <a> elements to Create the Application Interface.",
             steps: [
                 {
                     stepNo: 1,
                     componentName: "Caption",
                     status: "process",
                     stepHtmlDescription: "",
                     stepHtmlSourceCode: `
                         <h2>Sign Up</h2>
                     `,
                     stepHtmlSourceCodeScreenShot: "",
                     stepDescription: "Use the code provided below to paint the body and create a the form Caption using the <h1> tag, as shown in the image at the right side.",
                     stepCssSourceCode: `
                         body {
                         width: 100%;
                         height: 100%;
                         background-color: #8DF5E8;
                         display: flex;
                         justify-content: center;
                     }
                     `,
                     stepCssSourceCodeScreenShot: "https://res.cloudinary.com/cprojects/image/upload/v1661518477/TeachComp/signup-form/sign_up_2_scgwhv.svg",
                     stepJsDescription: "",
                     stepJsSourceCode: ``,
                     stepJsSourceCodeScreenShot: "",
                 },
                 {
                     stepNo: 2,
                     componentName: "Input One",
                     status: "process",
                     stepHtmlDescription: "",
                     stepHtmlSourceCode: `
                         <div>
                             <input class="user-input" placeholder="User Name" type="text">
                         </div>
                     `,
                     stepHtmlSourceCodeScreenShot: "",
                     stepDescription: "We would use the provided css properties to paint the Application Interface.",
                     stepCssSourceCode: `
                         .user-input, .email-input, .password-input {
                             width: 428px;
                             height: 40px;
                             border-radius: 45px;
                             margin-top: 20px;
                             margin-bottom: 30px;
                             padding-left: 15px;
                         }  
                     `,
                     stepCssSourceCodeScreenShot: "https://res.cloudinary.com/cprojects/image/upload/v1661518477/TeachComp/signup-form/signup_3_dwyrg4.svg",
                     stepJsDescription: "",
                     stepJsSourceCode: ``,
                     stepJsSourceCodeScreenShot: "",
                 },{
                     stepNo: 3,
                     componentName: "Input Two",
                     status: "process",
                     stepHtmlDescription: "",
                     stepHtmlSourceCode: `
                         <div>
                             <input class="email-input" placeholder="Email" type="text">
                         </div>
                     `,
                     stepHtmlSourceCodeScreenShot: "",
                     stepDescription: "",
                     stepCssSourceCode: `
                         
                     `,
                     stepCssSourceCodeScreenShot: "https://res.cloudinary.com/cprojects/image/upload/v1661518477/TeachComp/signup-form/signup_4_jtntrm.svg",
                     stepJsDescription: "",
                     stepJsSourceCode: ``,
                     stepJsSourceCodeScreenShot: "",
                 },{
                     stepNo: 4,
                     componentName: "Input Three",
                     status: "process",
                     stepHtmlDescription: "",
                     stepHtmlSourceCode: `
                         <div>
                             <input class="password-input" placeholder="Password" type="text">
                         </div>
                     `,
                     stepHtmlSourceCodeScreenShot: "",
                     stepDescription: "",
                     stepCssSourceCode: `
                         
                     `,
                     stepCssSourceCodeScreenShot: "https://res.cloudinary.com/cprojects/image/upload/v1661518477/TeachComp/signup-form/signup_5_b6vhj6.svg",
                     stepJsDescription: "",
                     stepJsSourceCode: ``,
                     stepJsSourceCodeScreenShot: "",
                 },{
                     stepNo: 4,
                     componentName: "Input Four",
                     status: "process",
                     stepHtmlDescription: "",
                     stepHtmlSourceCode: `
                         <div>
                             <span><input class="radio-input" type="radio"></span><span>I agree with <a href="#">Terms and conditions</a></span>
                         </div>
                     `,
                     stepHtmlSourceCodeScreenShot: "",
                     stepDescription: "",
                     stepCssSourceCode: `
                         
                     `,
                     stepCssSourceCodeScreenShot: "https://res.cloudinary.com/cprojects/image/upload/v1661518478/TeachComp/signup-form/signup_6_ttc8lk.svg",
                     stepJsDescription: "",
                     stepJsSourceCode: ``,
                     stepJsSourceCodeScreenShot: "",
                 },{
                     stepNo: 5,
                     componentName: "Button",
                     status: "process",
                     stepHtmlDescription: "",
                     stepHtmlSourceCode: `
                         <div>
                             <button class="btn">Create Account</button>
                         </div>
                     `,
                     stepHtmlSourceCodeScreenShot: "",
                     stepDescription: "",
                     stepCssSourceCode: `
                         .btn {
                             background-color: #E6C905;
                             width: 450px;
                             height: 60px;
                             border-radius: 45px;
                             margin-top: 20px;
                             margin-bottom: 30px;
                             padding: 5px;
                             box-shadow: 0px 6.01091px 10.0182px rgba(0, 0, 0, 0.25);
                             font-size: 30px;
                         }
                     `,
                     stepCssSourceCodeScreenShot: "https://res.cloudinary.com/cprojects/image/upload/v1661518480/TeachComp/signup-form/signup_7_x7shdl.svg",
                     stepJsDescription: "",
                     stepJsSourceCode: ``,
                     stepJsSourceCodeScreenShot: "",
                 }
             ],
         }
     ];
     
     
     const store = useStore();
     const router = useRouter();
     const pathSelected = ref("");
     const activeCard = ref(0);
     const completedAllSteps = ref(false);
     // const showUnRoutePage = computed(() => store.state.showUnRoutePage);
     
     async function selectRoute(path: string) {
         pathSelected.value = path;
         localStorage.setItem("pathSelected", path);
         await router.push(path);
         completedAllSteps.value = false;
     }
     
     const nextCard = () => {
         // showAnswer.value = false;
         const activeCount = activeCard.value + 1;
         activeCard.value = ProjectLessonSteps[0].steps.length === activeCount ? ProjectLessonSteps[0].steps.length - 1 : activeCount;
     };
     const previousCard = () => {
         // showAnswer.value = false;
         activeCard.value = activeCard.value === 0 ? 0 : activeCard.value - 1;
     };
     
     const showCompletedModal = () => {
         completedAllSteps.value = true;
     };
     
     </script>
     <template>
         <div>
             <NModal :show="completedAllSteps">
                 <NCard class="completed-steps-card" size="small">
                     <div class="" style="display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 40px;">
                         <h4 class="text-size-30px font-300 mt-3">Congratulations! on project completion</h4>
                         <button class="goto-test-btn" @click="selectRoute('/qna')">Test your skill</button>
                         <button class="goto-projects-btn" @click="selectRoute('/')">Start a new project</button>
                     </div>
                 </NCard>
             </NModal>
         </div>
         <div class="" style="">
                 <div class="steps-level bg-gray-500">
                     <h2>Steps: </h2><span><input type="radio"></span><span><input type="radio"></span>
                 </div>
                 <div
                     v-for="(step, index) in ProjectLessonSteps[0].steps"
                     :key="index"
                     class="card"
                     :class="{ active: activeCard === index, left: index < activeCard, right: index > activeCard }"
                    style=""
                 >
                     <h2>{{step.stepDescription }}</h2>        
     
                     <div class="buttons" style="">
                         <GameButton class="ctrl-btn bg-gray-500 hover:bg-gray-600 text-gray-50" @click="previousCard()"> Previous Step</GameButton>
                         <div class="ctrl-btn-divider">{{ ProjectLessonSteps[0].steps.length > 0 ? activeCard + 1 : 0 }}/ {{ ProjectLessonSteps[0].steps.length }}</div>
                         <GameButton class="ctrl-btn bg-gray-500 hover:bg-gray-600 text-gray-50" @click="nextCard()"> Next Step</GameButton>
                     </div>
                     <div style="">
                         <button class="finished-project-btn" style="margin-top: 30px; background-color: #05E6C9; height: 45px; width: 350px; border-radius: 45px" @click="showCompletedModal()"> Mark as completed</button>
                     </div> 
                 </div>
         </div>
     </template>
     
       <!-- transform: translateX(50%) rotateY(-20deg);
       transition: transform 0.4s ease, opacity 0.4s ease; -->
     <style lang="postcss">
     .card {
         @apply relative opacity-0;
        
         font-size: 1.5em;
         
         &.left {
             transform: translateX(-50%) rotateY(20deg);
         }
     
         &.active {
             cursor: pointer;
             opacity: 1;
             transform: translateX(0) rotateY(0deg);
         }
     
         .first-col-front {
             position: absolute;
             top: 0;
             left: 0;
             align-items: center;
             justify-content: center;
             height: 100%;
             width: 100%;
         }
     
         .first-col {
             position: relative;
         }
     
         
     
         .first-col-front {
             transform: rotateX(0deg);
         }
     
         .ctrl-btn {
             border-radius: 60px;
             background-color: #9700a3;
             margin-left: 30px;
             padding-left: 15px;
         }
     
         .ctrl-btn-divider {
             margin-left: 30px;
         }
     
         .buttons {
         }
         
         .finished-project-btn {
             box-shadow: 0px 9px 15px rgba(0, 0, 0, 0.1);
             transition: all 0.3s ease 0s;
             cursor: pointer;
             outline: none;
         }
         
         .finished-project-btn:hover {
            background-color: #9700a3;
            box-shadow: 0px 8px 15px rgba(0, 0, 0, 0.1);
            color: #fff;
            transform: translateY(-7px);
         }
     
     }
     
     .completed-steps-card {
         background-color: #005EA3;
         max-width: 600px;
         height: 400px;
         border-radius: 30px;
         justify-content: center;
         text-align: center;
         vertical-align: middle;
     }
     
     .goto-test-btn {
         background-color: yellow;
         width: 300px;
         height: 60px;
         border-radius: 45px;
         font-size: 20px;
     }
     
     .goto-projects-btn {
         background-color: yellowgreen;
         width: 300px;
         height: 60px;
         border-radius: 45px;
         font-size: 20px;
     }
     
     .steps-level {
         height: 48px;
     }
     
     
     </style>
     