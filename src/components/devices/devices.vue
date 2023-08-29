<script lang="ts" setup>
// import { onMounted, ref } from "vue";
// import 'codemirror/lib/codemirror.css'
// import 'codemirror/theme/material.css'
// import 'codemirror/mode/xml/xml'
// import 'codemirror/mode/javascript/javascript'
// import 'codemirror/mode/css/css'
// import { NPopconfirm } from "naive-ui";
// import CodeEditor from "@/components/CodeEditor/CodeEditor.vue";
// import ProjectSteps  from "@/components/ProjectSteps/ProjectSteps.vue";
// import Codemirror from "codemirror-editor-vue3";



const output = defineProps({  
    code: null
})

//data

//const code = "<html><body>" + output.code + "</body></html>";


const formattedOutput = (code: any) => {
    //format and display the code
    return "<div style='width: 545px; margin-top: -24px; margin-left: -10px; background: cover'>" + code + "</div>";
}
</script>

<template>
    <div>
        <iframe 
        :srcdoc='formattedOutput(output.code)'
        :height="607" 
        :width="545" 
        >
    </iframe>
    </div>
</template>
<style lang="css">

</style>
