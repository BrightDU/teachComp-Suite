<!-- <script lang="ts" setup>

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


// const showAnswer = ref(false);
// const showAddNewFlipCard = ref(false);
// const options: Record<string, unknown> | any = reactive({
//     flipCards: [],
// });
// const steps = projectLessons.map(val => val.steps[0]);

// const form = reactive({
//     question: "",
//     answer: "",
// });

// const getFlipCards = async () => {
//     //throws a custom event to get a flashcard from the electron store
//     //<== create a variable here to get a copy of the lesson steps
//     await ipcRenderer.invoke("getFlipCard").then((flipCardObjects: any) => {
//         if (flipCardObjects) {
//             const flipCards = Object.entries(flipCardObjects);
//             for (const [key, value] of flipCards) {
//                 let v: any = value;
//                 options.flipCards.push({
//                     ...v,
//                     ...{ key: key },
//                 });
//             }
//         }
//     });
// };

// onMounted(() => {
//     getFlipCards();
// });

// const addNewFlipCard = () => {
//     const key = Date.now();
//     const newFlipCard = { key, question: form.question, answer: form.answer };

//     if (form.question === "" || form.answer === "" || form.answer.replace(" ", "") === "" || form.question.replace(" ", "") === "") {
//         alert("oops, some fields are empty.");
//         return;
//     }
//     ipcRenderer.invoke("addFlipCard", newFlipCard).then((response: any) => {
//         if (response) {
//             options.flipCards.push(newFlipCard);
//             showAddNewFlipCard.value = false;
//             form.question = "";
//             form.answer = "";
//         }
//     });
// };

// const deleteFlipCard = (key: number | string) => {
//     ipcRenderer
//         .invoke("deleteFlipCard", key)
//         .then((deleted: boolean) => {
//             if (deleted) {
//                 let flipCards: Array<any> = options.flipCards;
//                 let change = flipCards.filter((flipCard: any) => flipCard.key !== key);
//                 options.flipCards = change;
//             }
//         })
//         .catch((e) => alert(e));
// };


const pid = '1';
</script>
-->
<script lang="ts" setup>

    import { useRoute } from "vue-router";
    import CodeEditorView from "@/components/CodeEditorView/CodeEditorView.vue";

    //composition api for route and router
    const route = useRoute();
   
</script>
<template>
    <!-- <div>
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
    <div class="h-[100%] w-[100%] overflow-y-auto overflowing-div" style="">
            <div class="steps-level bg-gray-500">
                <h2>Steps: </h2><span><input type="radio"></span><span><input type="radio"></span>
            </div>
            <div
                v-for="(step, index) in ProjectLessonSteps[0].steps"
                :key="index"
                class="card"
                :class="{ active: activeCard === index, left: index < activeCard, right: index > activeCard }"
               style="flex-direction: column; display: flex;"
            >
                <h2>{{step.stepDescription }}</h2> 
               
                <div class="first-col" style="width: 50%">
                    <div class="first-col-front">
                        <div class="code-area">
                           
                            <span v-html="$t('first_step_description')"></span>
                            <div class="html">
                                <NCode 
                                    :code="`
                                ${ step.stepHtmlSourceCode  }CSS 
                                ${ step.stepCssSourceCode  }`"
                                    language="javascript"
                                    :hljs="hljs"
                                    :word-wrap="true"
                                />  
                            </div> 
                        </div>
                    </div>
                </div>
               

                <div class="buttons flex items-center" style="justify-content: center;">
                    <GameButton class="ctrl-btn bg-gray-500 hover:bg-gray-600 text-gray-50" @click="previousCard()"> Previous Step</GameButton>
                    <div class="ctrl-btn-divider">{{ ProjectLessonSteps[0].steps.length > 0 ? activeCard + 1 : 0 }}/ {{ ProjectLessonSteps[0].steps.length }}</div>
                    <GameButton class="ctrl-btn bg-gray-500 hover:bg-gray-600 text-gray-50" @click="nextCard()"> Next Step</GameButton>
                </div>
                <div style="display: flex; justify-content: center;">
                    <button class="finished-project-btn" style="margin-top: 30px; background-color: #05E6C9; height: 45px; width: 350px; border-radius: 45px" @click="showCompletedModal()"> Mark as completed</button>
                </div> 
            </div>
    </div> --> 



    <div>
        <CodeEditorView/>
    </div>
</template>

<style lang="postcss">

</style>
