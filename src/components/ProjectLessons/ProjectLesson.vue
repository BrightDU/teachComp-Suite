<script lang="ts" setup>
import { NCode } from "naive-ui";
import javascript  from 'highlight.js/lib/languages/javascript';
import html  from 'highlight.js/lib/languages/javascript';
import hljs from 'highlight.js/lib/core';
// import { reactive } from "vue";


const projectLessons = defineProps({  
    lessonId: String,
    lessonWireframeImg: String,
    lessonHeaderTitle: String,
    lessonTechnologies: Array,
    lessonNote: String,
    lessonWireframeComponent: Object
})

//  const message = useMessage();
//  const showPopover: ref(false),

//  handleUpdateShow (show: boolean) {
//         message.success(show + '')
//       }
 
//holds the state of stepNo
// const stepNo = reactive({
//     step: null
// })



hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('html', html);

</script>

<template>
    <div v-for="(component, index) in projectLessons.lessonWireframeComponent" :key="index" class="code-wrapper">
        <div class="">
            <div v-for="(compo, index) in component.steps" :key="index" class="code ">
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
</template>
<style lang="scss">

.code {
    padding: 10px;
    border-radius: 20px;
    width: fit-content;
}


</style>
