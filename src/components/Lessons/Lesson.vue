<!-- <script lang="ts">
import { defineComponent, reactive, ref } from "vue";
import { NPopconfirm } from "naive-ui";
import { useRoute, useRouter } from "vue-router";
import GameButton from "@/views/pages/Games/GameComponents/GameButton.vue";

const Units = reactive([
    { 
        id: 1,
        lesson_id: "1",
        units: [
            "1",
            "2",
            "3",
            "4",
            "5",
        ]
    },
    {     
        id: 2,
        lesson_id: "2",
        units: [
            "1",
            "2",
            "3",
            "4",
        ]
    },
    {     
        id: 3,
        lesson_id: "3",
        units: [
            "1",
            "2",
            "3",
        ]
    }
]);

export default defineComponent({
    components: { NPopconfirm },
    setup() {     
        const router = useRouter();
        const route = useRoute();
        const { units, lessonid } = route.params;
        //const findamatchinid = Units.map(val => val.lesson_id == lessonid);
        //const units = findamatchinid.find(val)
        const activeUnit = ref(0);
        let punits: Array<any> = [];
        const completedAllUnits = ref(false);
        let lessoni: string;

        return {
            lessonid,
            punits,
            activeUnit, 
            findMatch: () => {
                for(let i = 0; i <= Units.length - 1; i++){
                    for(let j = 0; j <= lessonid.length - 1; j++){
                        if(Units[i].lesson_id === lessonid[j]){
                            punits = Units[i].units;
                            lessoni = lessonid[j];
                        }
                    }
                }
                console.log(punits);
                console.log(lessoni);
            },
            
            goBack: () => {
                router.go(-1);
            },
            nextUnit: () => {
                // showAnswer.value = false;
                const activeCount = activeUnit.value + 1;
                activeUnit.value = punits.length === activeCount ? punits.length - 1 : activeCount;
            },
            previousUnit: () => {
                // showAnswer.value = false;
                activeUnit.value = activeUnit.value === 0 ? 0 : activeUnit.value - 1;
            },
            
        }
    }
    
});


  
</script>
<template>
    <div>
        <NPopconfirm @positive-click="goBack()" placement="bottom-end">
            <template #trigger>
                <button class="exit-btn top-0 right-0 absolute p-10px rounded-md dark:bg-gray-700 hover:dark:bg-[var(--primaryColor)] bg-gray-300 hover:bg-[var(--primaryColor)]">
                    Exit Classroom
                </button>
            </template>
            Are you sure you want to Exit?
        </NPopconfirm>
    </div> -->
    <!-- <div class="white-board-main">   
       <div class="white-board-area">
            <div class="white-board" >
                <div class="class-slide" >
                    <h1>test</h1>
                </div>
            </div>
            <div class="buttons flex items-center  pt-10" style="justify-content: center;">
                <button class="ctrl-btn bg-gray-500 hover:bg-gray-600 text-gray-10" @click="findMatch()"> Previous </button>
                <div class="ctrl-btn-divider">/</div>
                <button class="ctrl-btn bg-gray-500 hover:bg-gray-600 text-gray-10" > Next </button>
            </div>
       </div>
    </div> -->
<!-- </template>
<style lang="postcss">

.white-board-main {
    display: flex;  
    justify-content: center;
    align-items: center;
}
.white-board-area {
    flex-direction: column;   
}
.white-board {
    width: 900px;
    height: 500px;
    border-radius: 30px;
    justify-content: center;
    align-items: center;
    text-align: center;
    border: solid 3px;
}
.ctrl-btn {
    border-radius: 50px;
    width: 140px;
    height: 30px;
    text-transform: uppercase;
}
.class-slide {
    @apply absolute opacity-0 top-0 left-0 h-[100%] w-[100%];
    display: flex;
    font-size: 1.5em;
    
    &.left {
        transform: translateX(-50%) rotateY(20deg);
    }

    &.active {
        cursor: pointer;
        opacity: 1;
        transform: translateX(0) rotateY(0deg);
    }
}
</style> -->
    <script lang="ts" setup>
    import { ref } from "vue";
    import GameButton from "@/views/pages/Games/GameComponents/GameButton.vue";
    import { NPopconfirm } from "naive-ui";
    import { useRoute, useRouter } from "vue-router";     
    // import { NCode, NModal, NCard } from "naive-ui";
    // import hljs from 'highlight.js/lib/core';
 

    const Units: Array<any> = [
        { 
            id: 1,
            lesson_id: "1",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe the meaning and purpose of an HTML.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }, 
                {
                    title: "What is HTML? </>",
                    description: `HTML stands for Hypertext Markup Language. It is a markup language used for building websites and web applications.`,
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "A Brief History of HTML 📜",
                    description: `HTML was developed in late 1991 by Tim Berners-Lee, also known as Tim BL, a computer scientist also known as the inventor of the World Wide Web. HTML was created to make it easier for authors who were scientists and academics with little or no printing experience to distribute structured documents. There have been different versions of HTML which include: HTML 1.0 was released in 1993, HTML 2.0 published in 1995, HTML 4.01 published in 1999, and currently we have HTML 5, which was published in 2012 and would be the focus for this course.`,
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "How does HTML work? </>",
                    description: `HTML uses elements enclosed within the opening and closing tags to display content on a web page. for example, "<p>Hello World</p>". This paragraph element contains an opening paragraph tag, the actual paragraph content, and a closing paragraph tag.`,
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Summary ✅",
                    description: "HTML is a Markup Language used to build websites and applications.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Next Steps 🚀",
                    description: "Head to the project section for practical and interactive projects to help you solidify your HTML skills. A simple HTML editor has been provided for you in the workspace.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },
        {     
            id: 2,
            lesson_id: "2",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe the meaning and purpose of an HTML editor.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }, 
                {
                    title: "What is HTML Editor? 💻",
                    description: "HTML Editor is an environment where HTML code are been written or edited.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Types of HTML Editor 💻",
                    description: "There are various types of HTML editors, which include simple ones such as Notepad and Notepad++ and more advanced ones such as Visual Studio Code, Atom Editor, Sublime Text, Emacs, etc. Many HTML editors can also handle related technologies such as CSS (Cascading Style Sheets), XML (Extensible Markup Language), JavaScript, etc.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Summary ✅",
                    description: "HTML Editor provides an environment for writing and editing HTML code.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Next Steps 🚀",
                    description: "Head to the project section for practical and interactive projects to help you solidify your HTML skills. A simple HTML editor has been provided for you in the workspace.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },
        {     
            id: 3,
            lesson_id: "3",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe the structure of the HTML Document and discuss each part.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },   
                {
                    title: "HTML Structure 🏗️",
                    description: "Every HTML Document has a tree structure. It starts with a parent (the root element) and consists of branches (the child elements).",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "HTML Structure 🏗️",
                    description: "HTML Document structure can be broken down into 3 parts: (1) DOCTYPE, which describes the type of HTML. For the most part, you will use <!DOCTYPE html>. (2) <head>, which describes meta-information about the site, such as the title and links to external CSS and JavaScript files. (3) <body>, which describes the actual content of the web page that the user will see and interact.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Summary ✅",
                    description: "HTML Document structure provides a template for building Web Pages.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Next Steps 🚀",
                    description: "Head to the project section for practical and interactive projects to help you solidify your HTML skills.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },
        {     
            id: 4,
            lesson_id: "4",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe HTML elements and their functions.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "HTML Tags and Elements </>",
                    description: "HTML elements are the building blocks of every web page. HTML uses elements with descriptive tag names to render contents on a Web page. It also provides a standard syntax for writing HTML code.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "HTML Tags and Elements </>",
                    description: "HTML elements are defined by an opening tag, the actual content, and a closing tag. For example, <p>Hello World</p>. This is a paragraph element.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Examples of HTML Tags </>",
                    description: "Examples of HTML tags include: <html></html>, <head></head>, <body></body>, <title></title>, <h1></h1>, <p></p>, <a></a>, <div></div>, <img /> and so on. HTML tags are used to display a unique type of content on the web page. For example, the <p></p> tags display a paragraph, while the <div></div> tags display a chunk(division) of content on the Web page. etc.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Examples of HTML Tags </>",
                    description: 'Some HTML elements do not have content ie <br> element. These types of elements are called "empty" elements, and they do not have a closing tag.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Summary ✅",
                    description: "HTML elements are used to display content on a website. An HTML element is a combination of the opening tag, content, and closing tag.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Next Steps 🚀",
                    description: "Head to the project section for practical and interactive projects to help you explore HTML elements.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },
        {     
            id: 5,
            lesson_id: "5",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe HTML attributes and the work they perform",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "HTML attribute 🇦",
                    description: 'HTML attributes are text added to the opening tags of an element. They provide additional information to elements and defines how contents are displayed on the web page. Attributes usually come in name/value pairs. For example name="value".',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Example of HTML attributes 🇦",
                    description: 'The example shows an img element with two attributes. The "src" attribute is used for defining the path or name of an image. The "alt" attribute is used to give an alternative text that will be displayed if the image does not load due to a poor internet connection, a bad image link, or if the user is using a screen reader to access the page. The image element can also have width and height attributes.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Example of HTML attributes 🇦",
                    description: 'The example shows an anchor element with one attribute (href).  The "href" attribute is used to define the destination the link goes to when clicked.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "All HTML attributes 🇦",
                    description: 'The table shows various HTML elements with attributes and their different uses.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Summary 🙌",
                    description: "HTML attributes are name-value pairs that are added to the opening tag of an HTML element and define how its contents are displayed on the web page.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Next Steps 🚀",
                    description: "Head to the project section for practical and interactive projects to help you explore HTML elements.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },
        {     
            id: 6,
            lesson_id: "6",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To state the meaning of ARIA and the importance of semantic HTML",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "HTML accessibility",
                    description: 'Accessibility, also known as "ally," is the quality of making a product, device, or tool easy to use or operate, therefore meeting the user\'s personalized needs. HTML accessibility focuses on making Web pages easy to access and navigate. HTML accessibility can be improved through semantic HTML.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: " Semantic HTML",
                    description: 'Semantic HTML ensures that the correct HTML element is applied for the right purpose. Tags like <button>, <form>, <head>, <footer>, <nav> and the headings <h1>, <h2>, etc are semantically rich because they convey the purpose of the element.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: " Semantic HTML",
                    description: 'Semantic HTML is the starting point for making the contents of a Web page accessible to users with physical and situational impairments. The example shows an HTML code with good and bad semantics.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "ARIA roles",
                    description: '(Accessible Rich Internet Applications) ARIA roles are HTML attributes based on web standards, added to HTML elements to make the HTML user components more accessible for users using assistive technologies. The example shows the application of an ARIA role navigation on a list of menu items.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Summary 🙌",
                    description: "ARIA roles are HTML attributes added to HTML elements to make the HTML user components more accessible for users using assistive technologies such as screen readers.", 
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Next Steps 🚀",
                    description: "Head to the project section for practical and interactive projects to help you explore ARIA roles.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },
        {     
            id: 7,
            lesson_id: "7",
            slides: [
                {
                    title: "Who is an HTML/Web developer?",
                    description: "An HTML/Web developer is a person who builds websites using HTML and related technologies such as CSS and Javascript.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Are there opportunities for HTML developers?",
                    description: "According to data, there are almost 2 billion websites, and all of them, active or inactive, were created using HTML in combination with technologies such as CSS and Javascript. One developer alone cannot handle these large numbers, which means HTML developers have good opportunities and will still be in demand, provided they are good at their skills.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },
        {     
            id: 8,
            lesson_id: "8",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe CSS and state its purpose.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "What is CSS",
                    description: 'CSS stands for "Cascading Style Sheets." CSS is a web technology and style sheet language used along with HTML to paint and beautify our web pages. It describes how the HTML elements are rendered.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "History of CSS 📜",
                    description: 'CSS was developed in 1994 by Håkon Wium Lie, a Norwegian programmer and standards activist who was the Chief Technology Officer (CTO) of Opera from 1998 until 2016. He developed the Cascading Style Sheets while working with Tim Berners-Lee and Robert Cailliau at CERN in 1994. Cascading style sheets help to separate content and presentation, including layout, color, and fonts, to improve accessibility, flexibility, and control of web pages. The first proposal for cascading style sheets was published in 1994. CSS1 was released in December 1996, and CSS2 in May 1998. CSS3 is the latest version and was released in 2005.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Summary 🙌",
                    description: "Cascading Style Sheets is used to improve accessibility, flexibility, and control of web pages.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },
        {     
            id: 9,
            lesson_id: "9",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe CSS Ruleset and its individual parts",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "CSS Syntax Rulesets 🎯",
                    description: "A CSS Syntax Ruleset (rule) consists of a selector and a declaration block. The syntax of a CSS syntax ruleset is shown.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "CSS Selectors 🎯",
                    description: "The selector selects the HTML element you want to style.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "CSS Declarations 🎯",
                    description: "The declaration block consists of a property: value pair. The declaration block can contain one or more declarations separated by semicolons. This example shows the use of the CSS syntax ruleset for styling an HTML element (the h1 selector).",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Summary 🙌",
                    description: "The declaration block consists of a property: value pair, which defines the CSS property and it's corresponding value.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },
        {     
            id: 10,
            lesson_id: "10",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe CSS attributes and selectors and their uses.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Attributes and Selectors 🎯",
                    description: 'Attributes, as described in the HTML Attributes Lesson, are text that is added to an HTML element to give additional details to the element. CSS uses attributes along side selectors to add specific style to a particular HTML element. Attributes can either be "id" or "class" attributes. ',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS styling with Attributes and Selectors 🎯",
                    description: 'To style an HTML element with an "id" attribute, we use a hash (#) symbol, followed by the value of the id. To style an HTML element with a "class" attribute, we use a period (.), followed by the value of the class. The example shows CSS styling for id and class selectors.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Summary 🙌",
                    description: "CSS styles can be applied to an HTML element using an id or class attribute and an element selector.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning or the project section to explore interactive CSS projects.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },
        {     
            id: 11,
            lesson_id: "11",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe the CSS Universal Selector and its application",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Universal Selector 🎯",
                    description: 'The universal selector, represented with an asterisk (*), is used to add CSS style to any type of element, i.e., <body>, <div>, <p>, <button>, on the Web page. The example shows CSS styling using a universal selector.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Summary 🙌",
                    description: "CSS Universal Selectors uses an asterisk (*) to style every element on the page.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning or the project section to explore interactive CSS projects.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },
        {     
            id: 12,
            lesson_id: "12",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe CSS colors and their applications",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Colors 🎨",
                    description: "CSS colors are a very important aspect of CSS. They help us add beauty to Web pages and apps.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Colors 🎨",
                    description: 'CSS colors are composed of red, green, and blue lights. and are using a combination of RGB values. The amount of red, green, and blue light determines the color we see. For example, the color "yellow" is a combination of red and green light with the absence of blue light. The color "cyan" is a combination of green and blue lights in the absence of red light, and the color "purple" is a combination of blue and red lights in the absence of green light. A combination of all three colors gives a "white" color.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Colors 🎨",
                    description: 'Each parameter (red, green, and blue) defines the intensity of the color with a value between 0 and 255. This means that there are 16,777,216 possible colors.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Methods of applying CSS colors to HTML elements 🎨",
                    description: 'The most common ways of applying cascading style sheets (CSS) to HTML elements include Color Keywords, Hexadecimal (HEX) color values, RGB color format, and HSL color format. We would take a look at each of them one after the other.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "(1) Color Keywords 🎨",
                    description: 'The color keywords are a simple and human-friendly approach to applying CSS to HTML elements. There are over one hundred color keyword values. The example shows common color keyword values.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "(2) Hexadecimal (HEX) color format 🎨",
                    description: 'The hexadecimal is a base-16 system that uses 0–9 as numerical values and letters a–f as values ranging from 10–15. Each color (red, green, and blue) is controlled using a hex value from 0 to 255, represented as 00 to FF. The hex code begins with a "#" to indicate that the color type is a hex code, followed by two digits for each color, starting with red, then green, then blue. The example shows a hex code color value for a paragraph element.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "(3) Red, Green, Blue (RGB) color format 🎨",
                    description: 'The red, green, and blue (RGB) color format is a numeric-based format that uses only numeric values ranging from 0 - 255 for each color. While using the RGB, 255 represents a high presence of light, while 0 represents a low presence of light. The examples show an RGB color value for a paragraph element.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "(4) Hue, Saturation, and Lightness (HSL) color format 🎨",
                    description: 'The hsl() format consists of three values in a comma-separated sequence. The first value represents the hue, which is a degree marker on the color wheel. The second value represents saturation, which is a percentage value where 100% means full color and 0% means no color, which results in white, black, or gray depending on the value of the final number in the sequence. Lightness is a percentage value that ranges from white at 100% to black at 0%. The example shows a hsl() color value for a paragraph element.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Summary 🙌",
                    description: "CSS colors add beauty to web pages. They can be added to HTML elements using Color keywords, Hexadecimal (Hex), RGB, and HSL color formats. ",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning or the project section to practicalize your skills in CSS colors.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },
        {     
            id: 13,
            lesson_id: "13",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe CSS margin and its applications",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS margin ",
                    description: "CSS margin is used to create spaces around an HTML element outside the borders of the elements. The margin property creates space around the four sides of an HTML element using the margin-top, margin-right, margin-bottom, and margin-left values.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS margin values and units",
                    description: 'The values of each side of an HTML element\'s margin can be',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS margin example",
                    description: 'The example shows a CSS margin applied for the h1 element.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Summary 🙌",
                    description: "CSS margin creates space outside an element's border. ",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },
                {
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning, or to the project section to practicalize your skills in CSS margin.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },
        {     
            id: 14,
            lesson_id: "14",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe CSS padding and its applications",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Padding </>",
                    description: "CSS padding is applied to create space around an HTML element's content inside a defined border. It is the space between an element's content and border. The padding property can be further divided into padding-top, padding-right, padding-bottom, and padding-left.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Padding values and units </>",
                    description: 'The values of each side of an HTML element\'s padding can be',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS padding example </>",
                    description: 'The example shows CSS padding applied for a div element\'s content.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Summary 🙌",
                    description: "CSS padding creates space inside an element's border.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning, or to the project section to practicalize your skills in CSS padding.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },{     
            id: 15,
            lesson_id: "15",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe CSS Width/Height and its applications",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Width and Height </>",
                    description: "The width property is applied to define the width of an HTML element. The HTML element's width is the portion inside an element's padding, border, and margin. The max-width property defines the maximum width of an HTML element. The height property is applied to define the height of an HTML element. The HTML element's height is the portion inside an element's padding, border, and margin. The max-height property defines the maximum height of an HTML element. The example defines the width and height for an HTML div element",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Width and Height Values </>",
                    description: "The values of the width and height properties can be",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Summary 🙌",
                    description: "CSS width and height properties define the width and height of an HTML element.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning, or to the project section to practicalize your skills in CSS width and height properties.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },{     
            id: 16,
            lesson_id: "16",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe the CSS Font Family and its examples",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Font Family",
                    description: 'The font-family property defines the font of an element text using a prioritized list of one or more font-family names. There are two types of font family names which are provided below. It is better to start with the "font family name" you want and end with a "generic family name". This allows the browser to pick a fallback font from the generic family if the desired font is not available.',
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Font Family Example",
                    description: "The example shows the font family style for an HTML paragraph element's text using the font family name and generic family name.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Summary 🙌",
                    description: "CSS font-family property defines the font of an element's text, using either the font family name or generic name.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning, or to the project section to practicalize your skills in CSS width and height properties.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },{     
            id: 17,
            lesson_id: "17",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe the CSS Font Size and its examples",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Font Size",
                    description: "The font-size property is used to define the font size of an HTML element's text. The value of the font size can be absolute or relative.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Font Size values",
                    description: "The values of a font-size can be defined in absolute-size keywords (xx-small, x-small, small, medium, large, x-large, xx-large, xxx-large), relative-size keywords (larger, smaller), pixel (px), Ems, Rems and percentage (%).",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Font Size examples",
                    description: "The examples show the font size for an HTML element.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Summary 🙌",
                    description: "CSS font-size is used to set the size of an HTML element's text.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning, or to the project section to practicalize your skills in CSS font-size.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        },{     
            id: 18,
            lesson_id: "18",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe the CSS Font style and its application",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Font style",
                    description: "The font-style property is used to define italic text. The font-style property value can be normal (texts are shown normally) or italics (texts are shown in italics).",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Font style example",
                    description: "The examples show the font style for an HTML element.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Summary 🙌",
                    description: "CSS font-style is used to set the style (normal or italic) of an HTML element's text.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning, or to the project section to practicalize your skills in CSS font-style.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }           
            ]
        },{     
            id: 19,
            lesson_id: "19",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe the CSS Font weight and its application",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Font weight",
                    description: "The CSS font-weight property is used to define the weight of a font. The font-weight value can be normal (default) or bold (thick).",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Font Weight Example",
                    description: "The example shows a font weight application to an HTML element.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Summary 🙌",
                    description: "CSS's font-weight property adds weight to an element's text.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning, or to the project section to practicalize your skills in CSS font-weight.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }           
            ]
        },{     
            id: 20,
            lesson_id: "20",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe the CSS Font Line Height and its application",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }, {
                    title: "CSS Line Height",
                    description: "Line height is the vertical distance between two lines of text. Line height plays an important role in helping the user read through the information on your website. Line heights are measured from the base of the current line to the baseline of the next.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Line Height values",
                    description: "Line height property values can be: normal (a normal line height, which is the default), number (a number to be multiplied with the current font-size to set the line height), length (a fixed line height measured in px, cm, etc.), percent (a percent of the current font-size), initial (sets a CSS property to its default value), inherit (sets a CSS property to inherit the value from its parent element).",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Line Height examples",
                    description: "The examples show the line height for an HTML element.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Summary 🙌",
                    description: "Line heights help to improve the reading experience of text on a web page.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning, or to the project section to practicalize your skills in CSS line height.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }            
            ]
        },{     
            id: 21,
            lesson_id: "21",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe the CSS letter spacing and its application.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Letter Spacing",
                    description: "The letter spacing property is used to increase or decrease the space between characters in a text.  It defines a horinzontal space between letters or characters to change the visual density of a line or text and improve its reading experience.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Letter spacing values",
                    description: "Letter spacing property values can be keyword values (e.g., normal), length values (px, em, etc.), initial (which sets a CSS property to its default value), and inherit (which sets a CSS property to inherit the value from its parent element).",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Letter Spacing Example",
                    description: "The example show the letter spacing for an HTML element.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Summary 🙌",
                    description: "The CSS letter-spacing property adds horizontal space to the characters of a text.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning, or to the project section to practicalize your skills in CSS letter spacing.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }       
            ]
        },{     
            id: 22,
            lesson_id: "22",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe the CSS word spacing and its application.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Word Spacing",
                    description: "The word-spacing property is used to increase or decrease the space between words in an HTML element. It defines a horinzontal space between words to improve its reading experience.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Word spacing values",
                    description: "Word spacing property values can be keyword values (e.g., normal), length values (px, em, rem, etc.), initial (which sets a CSS property to its default value), and inherit (which sets a CSS property to inherit the value from its parent element).",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Word Spacing Example",
                    description: "The example show the word spacing for an HTML element.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Summary 🙌",
                    description: "The CSS word-spacing property adds horizontal space to the word of an HTML element.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning, or to the project section to practicalize your skills in CSS word spacing.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }       
            ]
        },{     
            id: 23,
            lesson_id: "23",
            slides: [
                {
                    title: "Learning Objective 🎯",
                    description: "To describe the CSS text alignment and its application.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Text Alignment and Decoration",
                    description: "The CSS text-align property is used to define the horizontal alignment of text within an HTML element.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS text alignment values",
                    description: "CSS text alignment values can be left, right, center, or justify.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Text Alignment Example",
                    description: "The example shows the text alignment for an HTML element.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Text Decoration",
                    description: "The CSS text-decoration property defines all the decoration that can be added to an HTML element's text. The decorations values include text-decoration-line, text-decoration-color, text-decoration-style, and text-decoration-thickness.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "CSS Text Decoration Examples",
                    description: "The example shows the text decoration for an HTML element.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Summary 🙌",
                    description: "The CSS text alignment and decoration properties are used to add alignment and decoration to an HTML element's text.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                },{
                    title: "Next Steps 🚀",
                    description: "Head to the next lesson to continue your learning, or to the project section to practicalize your skills in CSS word spacing.",
                    image: "https://res.cloudinary.com/cprojects/image/upload/c_scale,h_148,w_281/v1669036042/TeachComp/shapes/square-thumbnail_aj5x9p.svg"
                }
            ]
        }
    ];
    
    
    // const store = useStore();
    const router = useRouter();
    const route = useRoute();
    const pathSelected = ref("");
    const activeUnit = ref(0);
    const completedAllSteps = ref(false);
    const { units, lessonid } = route.params;
    const punits = Units.filter(val => val.lesson_id === lessonid);
    // console.log(punits[0].slides);
    // const showUnRoutePage = computed(() => store.state.showUnRoutePage);
    
    async function selectRoute(path: string) {
        pathSelected.value = path;
        localStorage.setItem("pathSelected", path);
        await router.push(path);
        completedAllSteps.value = false;
    }
    
    const nextUnit = () => {
        //showAnswer.value = false;
        try {
            const activeUnitCount = activeUnit.value + 1;
            activeUnit.value = punits[0].slides.length === activeUnitCount ? punits[0].slides.length - 1 : activeUnitCount;
        } catch(e){
            if(e instanceof Error ) console.log(e.message);
        }
       
    };
    
    const previousUnit = () => {
        // showAnswer.value = false;
        activeUnit.value = activeUnit.value === 0 ? 0 : activeUnit.value - 1;
    };
    
    //go back to previous component
    const navigateBack = function(path: string) {
        router.push(path);
    }
    </script>
    <template>
        <div>
            <button class="lesson-back-button " @click="navigateBack('/selectlesson')"> Back</button>
            <div
                v-for="(unit, index) in punits[0].slides" :key="index"
                class="flex card"
                :class="{ active: activeUnit === index  }"
            >
                <!-- <h2>{{step.stepDescription }}</h2> -->
                <div class="white-board" style=""> 
                    <div>
                        <h1>{{ unit.title }}</h1>
                    </div>
                    <br>
                    <div>
                        <p>{{ unit.description }}</p>
                    </div>    
                    <!-- <div>
                        <p>{{ unit.description2 }}</p>
                    </div>   
                    <div>
                        <p>{{ unit.description3 }}</p>
                    </div>                           -->
                    <!-- <div>
                        <img :src={{ unit.image }}/>
                    </div>  -->
                </div>
                <div>
                    <!-- <img :src="step.stepCssSourceCodeScreenShot" /> -->
                    <div class="buttons flex">
                        <button class="class-btn bg-[#05E6C9] text-[#21665D]" @click="previousUnit()"> Previous</button>
                        <div class="ctrl-btn-divider">{{ punits[0].slides.length > 0 ? activeUnit + 1 : 0 }}/ {{ punits[0].slides.length }}</div>
                        <button class="class-btn bg-[#05E6C9]  text-[#21665D]" @click="nextUnit()"> Next</button>
                    </div>
                </div>
            </div>        
        </div>
    </template>
    
        <!-- transform: translateX(50%) rotateY(-20deg);
        transition: transform 0.4s ease, opacity 0.4s ease; -->
    <style lang="postcss">
    .card {
        justify-content: center;
        align-items: center;
        @apply absolute opacity-0 top-0 h-[100%] w-[100%];
        margin-top: 5px;
        flex-direction: column;   
        font-size: 1.5em;
        &.left {
            transform: translateX(-50%) rotateY(20deg);
        }
    
        &.active {
            cursor: pointer;
            opacity: 1;
            transform: translateX(0) rotateY(0deg);
        }
    
        .code-area {
            padding-top: 15px;
        }
    
        .buttons {
            margin-top: 25px;
            
        }
    
        .white-board {
            display: flex;
            flex-direction: column;
            background-color: white;
            padding-left: 10px;
            padding-right: 10px;
            color: #121212;
            width: 900px;
            height: 500px;
            border-radius: 30px;
            justify-content: center;
            align-items: center;
            text-align: center;
            box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);
        }
    }

    .lesson-back-button {
        border: 2px solid #05E6C9;
        padding: 4px 32px 4px 32px;
        margin-top: 10px;
        margin-bottom: 10px;
        margin-left: 10px;
        width: 120px;
        height: 40px;
        border-radius: 40px;
    }

    .lesson-back-button:hover {
        background-color: #DF24FA;
        color: #121212;
    }
    
    .class-btn {
        width: 160px;
        height: 48px;
        border-radius: 45px;
    }

    .ctrl-btn-divider {
        padding-top: 7px;
    }

    .class-btn:hover {
        background-color: #DF24FA;
    }
    /* .completed-steps-card {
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
     */
    
    </style>
    