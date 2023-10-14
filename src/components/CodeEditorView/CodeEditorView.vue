<script lang="ts" setup>
import Dexie from 'dexie';
import { onMounted, ref } from "vue";
import {  watch } from "@vue/runtime-core";
// const db  = require("../../dexie.config");
// import 'codemirror/lib/codemirror.css'
// import 'codemirror/theme/material.css'
// import 'codemirror/mode/xml/xml'
// import 'codemirror/mode/javascript/javascript'
// import 'codemirror/mode/css/css'
// import { NTabs, NTabPane } from "naive-ui";
// import CodeEditor from "@/components/CodeEditor/CodeEditor.vue";
// import ProjectSteps  from "@/components/ProjectSteps/ProjectSteps.vue";
import Device from "@/components/devices/devices.vue";
import { NPopconfirm, NTabs, NTabPane, NCode } from "naive-ui";
// import { BackToTop } from "@vicons/carbon";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
//import Codemirror from "codemirror-editor-vue3";
import { ipcRenderer } from "electron";


//define props
// const projectById: any = defineProps({
//     projectid: String
// })


//data
const ProjectStepsById: Array<any> = [
        {
            projectId: 1,
            generalInstruction: "Type the provided codes below into their respective #TODO sections of the index.html, index.css, and index.js files in the Sign-Up starter folder.We would use the <form>, <input>, <button>, <span>, <h1> and <a> elements to Create the Application Interface.",
            steps: [
                {
                    stepNo: 1,
                    componentName: "WELCOME TO PROJECT 1! 👋👋",
                    completed: true,
                    stepDescription: 'Type out the code snippet provided in each step to complete this project. Your code is saved automatically. Click on "next step" to continue. 🚧',
                },{
                    stepNo: 2,
                    componentName: "Create opening and closing canvas tags. 🚧",
                    completed: false,
                    stepDescription: "<canvas>  </canvas>",
                },{
                    stepNo: 3,
                    componentName: "Add an id attribute to the opening canvas tag. 🚧",
                    completed: false,
                    stepDescription: "<canvas id='canvas'>"
                },{
                    stepNo: 4,
                    componentName: "Add a width attribute of 400px to the opening canvas tag. 🚧",
                    completed: false,
                    stepDescription: "<canvas id='canvas' width='400px'>"
                },{
                    stepNo: 5,
                    componentName: "Add a height attribute of 400px to the opening canvas tag. 🚧",
                    completed: false,
                    stepDescription: "<canvas id='canvas' width='400px' height='400px'>"
                },{
                    stepNo: 6,
                    componentName: "Add a style attribute to the opening canvas tag to enable us to use CSS. 🚧",
                    completed: false,
                    stepDescription: "<canvas id='canvas' width='400px' height='400px' style=''>"
                },{
                    stepNo: 7,
                    componentName: "Add a background-color property to the style attribute to paint the canvas background. 🚧",
                    completed: false,
                    stepDescription: "<canvas id='canvas' width='400px' height='400px' style='background-color: #FFC0CB'>"
                },{
                    stepNo: 8,
                    componentName: "Well done! 👍 You've made a canvas, added width and height, and used CSS to paint the background.  🚧",
                    completed: false,
                    stepDescription: 'Click "Next Step" button to continue.'
                },{
                    stepNo: 9,
                    componentName: "We will now start to draw our triangle shape onto the canvas using Javascript.  🚧",
                    completed: false,
                    stepDescription: 'Click "Next Step" button to continue.'
                },{
                    stepNo: 10,
                    componentName: "On a line, add an opening script tag.  🚧",
                    completed: false,
                    stepDescription: '<script type="text/javascript">'
                },{
                    stepNo: 11,
                    componentName: "On a line, add a closing script tag. We will write our javascript code within these tags. 🚧",
                    completed: false,
                    stepDescription: '<' + '/script>'
                },{
                    stepNo: 12,
                    componentName:"On a new line inside the script tags, get the ID you assigned to the canvas earlier and store it in a variable. 🚧",
                    completed: false,
                    stepDescription: "var canvasId = document.getElementById('canvas');"
                },{
                    stepNo: 13,
                    componentName: "On a new line, get the drawing context (2D) and store it in another variable. 🚧",
                    completed: false,
                    stepDescription: "var triangle = canvasId.getContext('2d');"
                },{
                    stepNo: 14,
                    componentName: "On a new line, set the color of the triangle using it's hexcode. 🚧",
                    completed: false,
                    stepDescription: "triangle.fillStyle = '#C0FFF4';"
                },{
                    stepNo: 15,
                    componentName: 'Define the starting point of line 1 (x1,y1), using the "moveTo()" canvas method. 🚧',
                    completed: false,
                    stepDescription: "triangle.moveTo(50,250);"
                },{
                    stepNo: 16,
                    componentName: 'Define the end point of line 1 (x2, y2), using the "lineTo()" canvas method. 🚧',
                    completed: false,
                    stepDescription: "triangle.lineTo(200,150);"
                },{
                    stepNo: 17,
                    componentName: 'Define the end point of line 2 (x3,y3), using the "lineTo()" canvas method. 🚧',
                    completed: false,
                    stepDescription: "triangle.lineTo(350,250);"
                },{
                    stepNo: 18,
                    componentName: 'Define the end point of line 3 (x1,y1), using the "lineTo()" canvas method. 🚧',
                    completed: false,
                    stepDescription: "triangle.lineTo(50,250);" 
                },{
                    stepNo: 19,
                    componentName: "Let's paint the triangle using the fill() method. 🚧",
                    completed: false,
                    stepDescription: "triangle.fill()"
                },{
                    stepNo: 20,
                    componentName: "CONGRATULATIONS! 👏✨",
                    completed: false,
                    stepDescription: "Pat yourself on the back! 👍 You have successfully completed this project.!✨ ✅"
                }
            ]
        },
        {
            projectId: "2",
            generalInstruction: "Type the provided codes below into their respective #TODO sections of the index.html, index.css, and index.js files in the Sign-Up starter folder.We would use the <form>, <input>, <button>, <span>, <h1> and <a> elements to Create the Application Interface.",
            steps: [
                {
                    stepNo: 1,
                    componentName: "WELCOME TO PROJECT 2!",
                    status: "process",
                    stepDescription: "Type out the code snippet provided in each step to complete this project. Your code is saved automatically. Click on 'next step' to continue.",
                },{
                    stepNo: 2,
                    componentName: "Create an empty drawing canvas tags.",
                    status: "process",
                    stepDescription: "<canvas> </canvas>",
                },{
                    stepNo: 3,
                    componentName: "Add an id to the Opening Canvas tag.",
                    status: "process",
                    stepDescription: "<canvas id='canvas'>"
                },{
                    stepNo: 3,
                    componentName: "Use the width, height and style attributes to add width, height, and background color to our canvas.",
                    status: "process",
                    stepDescription: "<canvas id='canvas' width='400px' height='400px' style='background-color: #FFC0CB'>"
                },{
                    stepNo: 4,
                    componentName:``,
                    status: "process",
                    stepDescription: `Add the opening and closing script tags below  the canvas element.`
                },{
                    stepNo: 5,
                    componentName:`Get the id of the canvas element.`,
                    status: "process",
                    stepDescription: "var canvas = document.getElementById('canvas')",
                },{
                    stepNo: 6,
                    componentName: "Get the drawing context (2D) and store it in a variable.",
                    status: "process",
                    stepDescription: "var triangle = canvas.getContext('2d')"
                },{
                    stepNo: 7,
                    componentName: "Define the color of the square.",
                    status: "process",
                    stepDescription: "triangle.fillStyle = '#C0FFF4'"
                },{
                    stepNo: 8,
                    componentName: "Define the starting point of line 1 (x1,y1)",
                    status: "process",
                    stepDescription: "triangle.moveTo(50,250);"
                },{
                    stepNo: 9,
                    componentName: "Define the end point of line 1(x2,y2)",
                    status: "process",
                    stepDescription: "triangle.lineTo(200,150)"
                },{
                    stepNo: 10,
                    componentName: "Define the end point of line 2 (x3,y3)",
                    status: "process",
                    stepDescription: "triangle.lineTo(350,250)"
                },{
                    stepNo: 11,
                    componentName: "Define the end point of line 3 (x1,y1)",
                    status: "process",
                    stepDescription: "triangle.lineTo(50,250)" 
                },{
                    stepNo: 12,
                    componentName: "Paint the triangle",
                    status: "process",
                    stepDescription: "triangle.fill()"
                },{
                    stepNo: 13,
                    componentName: "YOU DID IT!",
                    status: "process",
                    stepDescription: "You have successfully completed this project, well done!"
                }
            ]
        }, {
            projectId: "3",
            stepNote: "We will build the calculator interface one after the other, starting with the outer elements.",
            generalInstruction: "Type the provided codes below into their respective #TODO sections of the index.html, index.css, and index.js files in the Sign-Up starter folder.We would use the <form>, <input>, <button>, <span>, <h1> and <a> elements to Create the Application Interface.",
            steps: [
                {
                    stepNo: 1,
                    componentName: "WELCOME TO PROJECT 3!",
                    status: "process",
                    stepDescription: "Type out the code snippet provided in each step to complete this project. Your code is saved automatically. Click on 'next step' to continue.",
                },{
                    stepNo: 2,
                    componentName: "Create an empty drawing canvas.",
                    status: "process",
                    stepDescription: "Testing...",
                },{
                    stepNo: 3,
                    componentName: "Add an id to the Opening Canvas tag.",
                    status: "process",
                    stepDescription: "canvas id='canvas'"
                },{
                    stepNo: 3,
                    componentName: "Use the width, height and style attributes to add width, height, and background color to our canvas.",
                    status: "process",
                    stepDescription: "canvas id='canvas' width='400px' height='400px' style='background-color: #FFC0CB;"
                },{
                    stepNo: 4,
                    componentName:``,
                    status: "process",
                    stepDescription: `Add the opening and closing script tags, below  the canvas element.`
                },{
                    stepNo: 5,
                    componentName:`Get the id of the canvas element.`,
                    status: "process",
                    stepDescription: "var canvas = document.getElementById('canvas')",
                },{
                    stepNo: 6,
                    componentName: "Get the drawing context (2D) and store it in a variable.",
                    status: "process",
                    stepDescription: "var triangle = canvas.getContext('2d')"
                },{
                    stepNo: 7,
                    componentName: "Define the color of the square.",
                    status: "process",
                    stepDescription: "triangle.fillStyle = '#C0FFF4'"
                },{
                    stepNo: 8,
                    componentName: "Define the starting point of line 1 (x1,y1)",
                    status: "process",
                    stepDescription: "triangle.moveTo(50,250);"
                },{
                    stepNo: 9,
                    componentName: "Define the end point of line 1(x2,y2)",
                    status: "process",
                    stepDescription: "triangle.lineTo(200,150)"
                },{
                    stepNo: 10,
                    componentName: "Define the end point of line 2 (x3,y3)",
                    status: "process",
                    stepDescription: "triangle.lineTo(350,250)"
                },{
                    stepNo: 11,
                    componentName: "Define the end point of line 3 (x1,y1)",
                    status: "process",
                    stepDescription: "triangle.lineTo(50,250)" 
                },{
                    stepNo: 12,
                    componentName: "Paint the triangle",
                    status: "process",
                    stepDescription: "triangle.fill()"
                },{
                    stepNo: 13,
                    componentName: "YOU DID IT!",
                    status: "process",
                    stepDescription: "You have successfully completed this project, well done!"
                }
            ]
        },{
            projectId: 4,
            generalInstruction: "Type the provided codes below into their respective #TODO sections of the index.html, index.css, and index.js files in the Sign-Up starter folder.We would use the <form>, <input>, <button>, <span>, <h1> and <a> elements to Create the Application Interface.",
            steps: [
                {
                    stepNo: 1,
                    componentName: "WELCOME TO PROJECT 4! 👋👋",
                    completed: true,
                    stepDescription: 'Type out the code snippet provided in each step to complete this project. Your code is saved automatically. Click on "next step" to continue. 🚧',
                },{
                    stepNo: 2,
                    componentName: "Create opening and closing canvas tags. 🚧",
                    completed: true,
                    stepDescription: "<canvas>  </canvas>",
                },{
                    stepNo: 3,
                    componentName: "Add an id attribute to the opening canvas tag. 🚧",
                    completed: true,
                    stepDescription: "<canvas id='canvas'>"
                },{
                    stepNo: 4,
                    componentName: "Add a width attribute of 600px to the opening canvas tag. 🚧",
                    completed: true,
                    stepDescription: "<canvas id='canvas' width='600px'>"
                },{
                    stepNo: 5,
                    componentName: "Add a height attribute of 600px to the opening canvas tag. 🚧",
                    completed: true,
                    stepDescription: "<canvas id='canvas' width='600px' height='600px'>"
                },{
                    stepNo: 6,
                    componentName: "Add a style attribute to the opening canvas tag to enable us to use CSS. 🚧",
                    completed: true,
                    stepDescription: "<canvas id='canvas' width='600px' height='600px' style=''>"
                },{
                    stepNo: 7,
                    componentName: "Add a background-color property to the style attribute to paint the canvas background. 🚧",
                    completed: true,
                    stepDescription: "<canvas id='canvas' width='600px' height='600px' style='background-color: #C0FFF4'>"
                },{
                    stepNo: 8,
                    componentName: "Well done! 👍 You've made a canvas, added width and height, and used CSS to paint the background.  🚧",
                    completed: true,
                    stepDescription: 'Click "Next Step" button to continue.'
                },{
                    stepNo: 9,
                    componentName: "We will now start to draw our triangle shape onto the canvas using Javascript. 🚧",
                    completed: true,
                    stepDescription: 'Click "Next Step" button to continue.'
                },{
                    stepNo: 10,
                    componentName: "On a line, add an opening script tag. Then add a type attribute. 🚧",
                    completed: true,
                    stepDescription: "<script type='text/javascript'>"
                },{
                    stepNo: 11,
                    componentName: "On a line, add a closing script tag. We will write our javascript code within these tags. 🚧",
                    completed: true,
                    stepDescription: '<' + '/script>'
                },{
                    stepNo: 12,
                    componentName:"On a new line inside the script tags, get the ID you assigned to the canvas earlier and store it in a variable. 🚧",
                    completed: true,
                    stepDescription: "var canvasId = document.getElementById('canvas');"
                },{
                    stepNo: 13,
                    componentName: "On a new line, get the drawing context (2D) and store it in another variable. 🚧",
                    completed: true,
                    stepDescription: "var hamburger = canvasId.getContext('2d');"
                },{
                    stepNo: 14,
                    componentName: "On a new line, set the color of the Hamburger using it's hexcode. 🚧",
                    completed: true,
                    stepDescription: "hamburger.fillStyle = '#FFAA01';"
                },{
                    stepNo: 15,
                    componentName: 'On a new line, start a new drawing path using the beginPath() method. 🚧',
                    completed: true,
                    stepDescription: "hamburger.beginPath();"
                },{
                    stepNo: 16,
                    componentName: 'On a new line, use the arc() method to create the top bread slice. 🚧',
                    completed: true,
                    stepDescription: "hamburger.arc(200, 300, 150, 0*Math.PI, 1*Math.PI, true);"
                },{
                    stepNo: 17,
                    componentName: 'On a new line, fill the top bread slice with the hamburger color. 🚧',
                    completed: true,
                    stepDescription: "hamburger.fill();"
                },{
                    stepNo: 18,
                    componentName: 'On a new line, set the color for the Lettuce. 🚧',
                    completed: true,
                    stepDescription: "hamburger.fillStyle = '#1a8738';" 
                },{
                    stepNo: 19,
                    componentName: "On a new line, draw the Lettuce using the fillRect() method. 🚧",
                    completed: true,
                    stepDescription: "hamburger.fillRect(45, 305, 310, 10);"
                },{
                    stepNo: 20,
                    componentName: "On a new line, set a color for the meat. 🚧",
                    completed: true,
                    stepDescription: "hamburger.fillStyle = '#FF2B01';"
                },{
                    stepNo: 21,
                    componentName: "On a new line, draw the meat using the fillRect() method. 🚧",
                    completed: true,
                    stepDescription: "hamburger.fillRect(45, 320, 310, 25);"
                },{
                    stepNo: 22,
                    componentName: "On a new line, set the color for the lower Bread (Bun) slice using the fillStyle property. 🚧",
                    completed: true,
                    stepDescription: "hamburger.fillStyle = '#ffaa01';"
                },{
                    stepNo: 23,
                    componentName: "On a new line, draw the lower Bread slice using the fillRect() method. 🚧",
                    completed: true,
                    stepDescription: "hamburger.fillRect(50, 350, 300, 40);"
                },{
                    stepNo: 24,
                    componentName: "On a new line, set the color for the bread seeds. 🚧",
                    completed: true,
                    stepDescription: "hamburger.fillStyle = '#fff7e6';"
                },{
                    stepNo: 25,
                    componentName: "On a new line, start the drawing path for the seeds, using the beginPath() method. 🚧",
                    completed: true,
                    stepDescription: "hamburger.beginPath();"
                },{
                    stepNo: 26,
                    componentName: "On a new line, draw a seed onto the top bread slice. 🚧",
                    completed: true,
                    stepDescription: "hamburger.ellipse(100, 200, 4, 7, Math.PI / 4, 0, 2 * Math.PI);"
                },{
                    stepNo: 27,
                    componentName: "On a new line, draw the second seed onto the top bread slice. 🚧",
                    completed: true,
                    stepDescription: "hamburger.ellipse(120, 200, 4, 7, Math.PI / 4, 0, 2 * Math.PI);"
                },{
                    stepNo: 28,
                    componentName: "On a new line, draw the third seed onto the top bread slice. 🚧",
                    completed: true,
                    stepDescription: "hamburger.ellipse(155, 200, 4, 7, Math.PI / 4, 0, 2 * Math.PI);"
                },{
                    stepNo: 29,
                    componentName: "On a new line, draw the fourth seed onto the top bread slice. 🚧",
                    completed: true,
                    stepDescription: "hamburger.ellipse(185, 200, 4, 3, Math.PI / 4, 0, 2 * Math.PI);"
                },{
                    stepNo: 30,
                    componentName: "On a new line, draw the fifth seed onto the top bread slice. 🚧",
                    completed: true,
                    stepDescription: "hamburger.ellipse(205, 200, 4, 7, Math.PI / 4, 0, 2 * Math.PI);"
                },{
                    stepNo: 31,
                    componentName: "On a new line, draw the sixth seed onto the top bread slice. 🚧",
                    completed: true,
                    stepDescription: "hamburger.ellipse(250, 200, 4, 7, Math.PI / 4, 0, 2 * Math.PI);"
                },{
                    stepNo: 32,
                    componentName: "On a new line, draw the seventh seed onto the top bread slice. 🚧",
                    completed: true,
                    stepDescription: "hamburger.ellipse(300, 200, 4, 7, Math.PI / 4, 0, 2 * Math.PI);"
                },{
                    stepNo: 33,
                    componentName: "CONGRATULATIONS! 👏✨",
                    completed: true,
                    stepDescription: "Pat yourself on the back! 👍 You have successfully completed this project.!✨ ✅"
                }
            ]
        },{
            projectId: 5,
            generalInstruction: "Type the provided codes below into their respective #TODO sections of the index.html, index.css, and index.js files in the Sign-Up starter folder.We would use the <form>, <input>, <button>, <span>, <h1> and <a> elements to Create the Application Interface.",
            steps: [
                {
                    stepNo: 1,
                    componentName: "WELCOME TO PROJECT 5! 👋👋",
                    completed: true,
                    stepDescription: 'Type out the code snippet provided in each step to complete this project. Your code is saved automatically. Click on "next step" to continue. 🚧',
                },{
                    stepNo: 2,
                    componentName: "Create the Heading 1 tags.' 🚧",
                    completed: true,
                    stepDescription: "<h1>  </h1>",
                },{
                    stepNo: 3,
                    componentName: "Add the text 'Heading 1' to them. 🚧",
                    completed: true,
                    stepDescription: "<h1> Heading 1 </h1>"
                },{
                    stepNo: 4,
                    componentName: "Add a red color to the text, using the style attribute. 🚧",
                    completed: false,
                    stepDescription: "<h1 style='color: red'> Heading 1 </h1>"
                },{
                    stepNo: 5,
                    componentName: "On a new line, create the Heading 2 tags.' 🚧",
                    completed: false,
                    stepDescription: "<h2>  </h2>",
                },{
                    stepNo: 6,
                    componentName: "Add the text 'Heading 2' to them. 🚧",
                    completed: false,
                    stepDescription: "<h2> Heading 2 </h2>"
                },{
                    stepNo: 7,
                    componentName: "Add a blue color to the text, using the style attribute. 🚧",
                    completed: false,
                    stepDescription: "<h2 style='color: blue'> Heading 2 </h2>"
                },{
                    stepNo: 8,
                    componentName: "On a new line, create the Heading 3 tags.' 🚧",
                    completed: false,
                    stepDescription: "<h3>  </h3>",
                },{
                    stepNo: 9,
                    componentName: "Add the text 'Heading 3' to them. 🚧",
                    completed: false,
                    stepDescription: "<h3> Heading 3 </h3>"
                },{
                    stepNo: 10,
                    componentName: "Add a yellow color to the text, using the style attribute. 🚧",
                    completed: false,
                    stepDescription: "<h3 style='color: yellow'> Heading 3 </h3>"
                },{
                    stepNo: 11,
                    componentName: "On a new line, create the Heading 4 tags.' 🚧",
                    completed: false,
                    stepDescription: "<h4>  </h4>",
                },{
                    stepNo: 12,
                    componentName: "Add the text 'Heading 4' to them. 🚧",
                    completed: false,
                    stepDescription: "<h4> Heading 4 </h4>"
                },{
                    stepNo: 13,
                    componentName: "Add an orange color to the text, using the style attribute. 🚧",
                    completed: false,
                    stepDescription: "<h4 style='color: orange'> Heading 4 </h4>"
                },{
                    stepNo: 14,
                    componentName: "On a new line, create the Heading 5 tags.' 🚧",
                    completed: false,
                    stepDescription: "<h5>  </h5>",
                },{
                    stepNo: 15,
                    componentName: "Add the text 'Heading 5' to them. 🚧",
                    completed: false,
                    stepDescription: "<h5> Heading 5 </h5>"
                },{
                    stepNo: 16,
                    componentName: "Add a brown color to the text, using the style attribute. 🚧",
                    completed: false,
                    stepDescription: "<h5 style='color: brown'> Heading 5 </h5>"
                },{
                    stepNo: 17,
                    componentName: "On a new line, create the Heading 6 tags.' 🚧",
                    completed: false,
                    stepDescription: "<h6>  </h6>",
                },{
                    stepNo: 18,
                    componentName: "Add the text 'Heading 6' to them. 🚧",
                    completed: false,
                    stepDescription: "<h6> Heading 6 </h6>"
                },{
                    stepNo: 19,
                    componentName: "Add a green color to the text, using the style attribute. 🚧",
                    completed: false,
                    stepDescription: "<h6 style='color: green'> Heading 6 </h6>"
                },{
                    stepNo: 20,
                    componentName: "CONGRATULATIONS! 👏✨✨",
                    completed: false,
                    stepDescription: "Pat yourself on the back! 👍 You have learned how to use the H tags!. ✨ ✅"
                }
            ]
        }
    ];

    
// Create a new Dexie database instance
const db = new Dexie('TeachCompDB');


db.version(4).stores({ 
    users: '++id, name, email',
    tasks: '++id, title, completed, userId',
    projectCodeTable: '++id, activeCode, projectId',
    projectSteps: '++id, projectId, stepNo, componentName, completed, stepDescription' 
});

const store = useStore();
const router = useRouter();
// let code = ref(localStorage.getItem('saveCode'));
let code = ref(); //get last saved code for this project and populate the state
let activeCard = ref(0);


//watches the code state for changes, then persists the latest change to it's project id
 watch(code, () => {

    if(code.value){
        //update code for a projectid, using transaction to make it atomic
        db.transaction('rw', db._allTables.projectCodeTable, async () => {
            // Check if the project with the specified ID exists
            const projectToUpdate = await db._allTables.projectCodeTable.where('projectId').equals(store.state.projectid).first();

            if (projectToUpdate) {
                // Update the code of the project
                projectToUpdate.activeCode = code.value;
                
                // Use .put() to update the project in the 'projects' table
                await db._allTables.projectCodeTable.put(projectToUpdate, store.state.projectid);
                console.log(`Project with ID ${store.state.projectid} updated successfully.`);
            } else {
                console.log(`Project with ID ${store.state.projectid} not found. Creating a new entry for it`);
                 //save a new code into database table
                db._allTables.projectCodeTable.add({activeCode: JSON.stringify(code.value), projectId: store.state.projectid})
                .then(id => {
                    console.log(`Project code with ID ${id} created successfully.`);
                })
                .catch(error => {
                    console.error('Error creating project code:', error);
                });
            }
        })
        .catch(error => {
            console.error('Error updating project code:', error);
        });

    }
})


//receives the persisted data and updates the state on component mount
onMounted(() => {
    //retrieve code by projectId
    db._allTables.projectCodeTable.where('projectId').equals(store.state.projectid).first()
    .then(project => {
        if (project) {
            code.value = project.activeCode;
            console.log(`Project code for project ID ${store.state.projectid}: is ${code.value}`);
        } else {
            console.log('Project not found');
        }
    })
    .catch(error => {
        console.error('Error retrieving project code:', error);
    });
})
       

const cmOptions = {
    mode: "xml",
    lineWrapping: true,
    theme: "dracula", // Theme
    lineNumbers: true, // Show line number
    smartIndent: true, // Smart indent
    indentUnit: 2, // The smart indent unit is 2 spaces in length
    foldGutter: true, // Code folding
    styleActiveLine: true, // Display the style of the selected row
    font: '32px sans-serif'
};


//find where route.id === steps.id, and retrieve the steps for that project
const getProjectById = ProjectStepsById.filter(project => project.projectId === store.state.projectid);
const goBack = () => {
    router.go(-1);
};
//step Next and Previous button controls
const nextCard = () => {
    // showAnswer.value = false;
    const activeCount = activeCard.value + 1;
    activeCard.value = getProjectById[0].steps.length === activeCount ? getProjectById[0].steps.length - 1 : activeCount;
};
const previousCard = () => {
    // showAnswer.value = false;
    activeCard.value = activeCard.value === 0 ? 0 : activeCard.value - 1;
};

// clears the code editor
const clearCode = () => {
    localStorage.clear();
    code.value = ""
}


const completionPercentage = () => {
    const completedTasks =  getProjectById[0].steps.filter((step: { completed: boolean; }) => step.completed);
    return Math.round((completedTasks.length /  getProjectById[0].steps.length ) * 100);
}

</script>

<template>
    <div class="code-editor-view">
        <div class="code-side">
            <button class="back-button" @click="goBack()"> Back</button>
            <div class="steps-buttons">
                <button class="control-button" @click="previousCard()"> Previous Step</button>
                <div class="control-button-divider dark:text-[#ffffff]">{{ getProjectById[0].steps.length > 0 ? activeCard + 1 : 0 }} / {{ getProjectById[0].steps.length }}</div>
                <button class="control-button" @click="nextCard()"> Next Step</button>
                <!-- <button class="control-button" @click="clearCode"> Clear Code</button> -->
            </div>
            <button class="control-button" @click="nextCard()">Mark as completed</button>
            <div
                v-for="(step, index) in getProjectById[0].steps"
                :key="index"
                class="each-step"
                :class="{ active: activeCard === index, left: index < activeCard, right: index > activeCard }"
                style=""
            >
                <h1  style="margin-left: 10px; font-size: 1em; line-height: 1.2em; font-weight:200;" class="code-head text-[#E60522] dark:text-[#FC7385]">{{ step.componentName  }}</h1>    
                <!-- <p style="width: 600px" v-html="step.stepDescription"></p> -->
               <div style="margin-left: 10px;  width: 650px; line-height: 1.4em; font-size: 1em;" class="text-[#121212] dark:text-[#ffffff]">
                    <NCode 
                        :code="step.stepDescription"
                        :word-wrap="true"
                    />
               </div>
               <div>
                    <div class="progress-bar">
                    <div class="progress" :style="{ width: completionPercentage() + '%' }"></div>
                    </div>
                    <p>{{ completionPercentage() }}% completed</p>
                </div>
                <div style="">
                    <button class="finished-project-btn" style="margin-top: 30px; background-color: #05E6C9; height: 45px; width: 350px; border-radius: 45px"> Mark as completed</button>
                </div> 
            </div>
                       
            <div style="margin-top: 5em; font-size: medium;">
                <NTabs size="small" type="line" class="">   
                    <NTabPane name="CODE" tab="CODE" class="tab">
                        <Codemirror    
                            v-model:value="code"
                            :options="cmOptions"
                            :height="450"
                            :width="650"
                        >     
                        </Codemirror>
                    </NTabPane> 
                </NTabs>
            </div>
        </div>
        <div class="preview-side">
            <NPopconfirm @positive-click="clearCode" placement="bottom-end">
                <template #trigger>
                    <button class="clear-code relative p-5px text-[#ffffff] hover:dark:text-[#121212] dark:bg-[#E60522] hover:dark:bg-[#FADF24] bg-[#E60522] hover:bg-[#FADF24]">
                       Clear Code
                    </button>
                </template>
                Are you sure you want to clear your code?
            </NPopconfirm>
            <div class="device">
                <div class="content">
                    <Device :code="code"/>
                </div>
            </div>
        </div> 
    </div>
</template>
<style lang="postcss">


.code-editor-view {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
}

.code-side, .preview-side {
    width: 50%;
}

.each-step {
    @apply absolute opacity-1;

    &.left {
        transform: translateX(-50%);
    }

    &.active {
        cursor: pointer;
        opacity: 1;
        transform: translateX(0);
    }
    padding-top: 10px;
}

.steps-buttons {
    display: flex;
    flex-direction: row;
    margin: 8px 0 8px 0;
    color: #121212;
}
.back-button {
    border: 2px solid #05E6C9;
    padding: 4px 32px 4px 32px;
    margin-top: 10px;
    margin-bottom: 10px;
    margin-left: 10px;
    width: 120px;
    height: 40px;
    border-radius: 40px;
}
.control-button {
    background-color: #FADF24;
    border-radius: 45px;
    color: #121212;
    width: 160px;
    height: 38px;
    padding: 4px 32px 4px 32px;
    margin-left: 10px;
   
}
.control-button:hover {
    background-color: #05E6C9;
    border-radius: 45px;
    color: #121212;
    width: 160px;
    height: 40px;
    padding: 4px 32px 4px 32px;
   
}
.control-button-divider {
    padding: 5px 3px 5px 7px;
    margin: 5px 0 5px 0;
}

.clear-code {
    margin-top: 2px;
    border-radius: 45px;
    margin-left: 490px;
}

.device {
  position: absolute;
  width: 40.625em;
  height:  48em;
  margin: auto;
  margin-top: 2px;
  border: 16px turquoise solid;
  border-top-width: 32px;
  border-bottom-width: 32px;
  border-radius: 36px;
  background-color: #ffffff;
}

.progress-bar {
  width: 100%;
  height: 20px;
  background-color: #eee;
  margin-top: 10px;
  border-radius: 20px;
}

.progress {
  height: 100%;
  background-color: #00cccc;
}

</style>
