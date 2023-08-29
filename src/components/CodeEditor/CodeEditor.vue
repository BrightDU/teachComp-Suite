<script lang="ts" setup>
import { ref } from "vue";
import codemirror from "codemirror";
import Codemirror from "codemirror-editor-vue3";
// import 'codemirror/lib/codemirror.css'
// import 'codemirror/theme/material.css'
// import 'codemirror/mode/xml/xml'
// import 'codemirror/mode/javascript/javascript'
// import 'codemirror/mode/css/css'
// import type { Editor, EditorConfiguration } from "codemirror";

const code = ref('');
const cminstance = ref('');
const codeValue = ref('');
const html = ref('');


//props
const code_editor_props = defineProps({
    value: String,
    onChange: Function,
})

const cmOptions = {
    mode: "xml",
    // lineWrapping: true,
    theme: "dracula", // Theme
    // lineNumbers: true, // Show line number
    // smartIndent: true, // Smart indent
    // indentUnit: 2, // The smart indent unit is 2 spaces in length
    // foldGutter: true, // Code folding
    // styleActiveLine: true, // Display the style of the selected row
   
};

// function onChange(value: string) {
//     html.value = value;
//     console.log(html.value);
    
// }
      
function onFocus(cm: any, event: FocusEvent) {
    console.log("onFocus", cm, event);
    cm.getDoc().on("beforeChange", (instance: any, obj: any) => {
        console.log("beforeChange", instance, obj);
    });
}

const srcDOC = `<html><body>{{ html.value }}</body></html>`;
</script>

<template>
    <div class="code-editor-view">
        <div class="code-side">
            <Codemirror    
                :v-model="html"
                :options="cmOptions"
                :height="350"
                :width="600"
            >     
            </Codemirror>
        </div>
    </div>
    
</template>
<style lang="css">
.code-editor-view {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
}

.code-side, .preview-side {
    width: 50%;
    
}


</style>
