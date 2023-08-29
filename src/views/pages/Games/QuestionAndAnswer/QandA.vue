<script lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { NPopconfirm, NModal, NCard, useDialog } from "naive-ui";

// import GameButton from "@/views/pages/Games/GameComponents/GameButton.vue";

const questionNAnswers = reactive([{
        q: "What is the proper syntax for an HTML element?",
        a: "o4",
        o: {
            o1: "<element>Pen<element/>",
            o2: "<element>Pen</element",
            o3: "<element> Pen <element />",
            o4: "<element>Pen</element>"
        },
        level: "beginner"
    },{
        q: "How do you create a html video element?",
        a: "o1",
        o: {
            o1: "<video></video>",
            o2: "video||video",
            o3: "<element = video/>",
            o4: "<watch></watch>"
        },
        level: "beginner"
    },{
        q: "Which of these elements italicizes text?",
        a: "o3",
        o: {
            o1: "<strong>",
            o2: "<italic>",
            o3: "<em>",
            o4: "<i>"
        },
        level: "beginner"
    },{
        q: "What is the element <br/> used for?",
        a: "o2",
        o: {
            o1: "To add a bridge in our code",
            o2: "Inserting line breaks",
            o3: "Shifting Items upwards",
            o4: "Deleting contents"
        },
        level: "beginner"
    },{
        q: "How do you add a horizontal rule element?",
        a: "o4",
        o: {
            o1: "<rule>",
            o2: "<horizon>",
            o3: "<horizontal rule/>",
            o4: "<hr/>"
        },
        level: "beginner"
    },{
        q: "How many heading tags are present in HTML5?",
        a: "o1",
        o: {
            o1: "6",
            o2: "2",
            o3: "16",
            o4: "7"
        },
        level: "beginner"
    },{
        q: "Which among these is not a proper way to group HTML elements?",
        a: "o3",
        o: {
            o1: "<table>",
            o2: "<div>",
            o3: "<span>",
            o4: "<section>"
        },
        level: "intermediate"
    },{
        q: "Which of the following is a link attribute in an anchor tag?",
        a: "o2",
        o: {
            o1: "link",
            o2: "href",
            o3: "<link/>",
            o4: "<href></href>"
        },
        level: "intermediate"
    },{
        q: "Which item is an audio attribute?",
        a: "o4",
        o: {
            o1: "controls",
            o2: "mute",
            o3: "alt",
            o4: "options 1 and 2"
        },
        level: "intermediate"
    },{
        q: "What attribute makes a video element keep repeating a particular video?",
        a: "o1",
        o: {
            o1: "loop",
            o2: "mute",
            o3: "erased",
            o4: "paused"
        },
        level: "intermediate"
    },{
        q: "What features come along with the Control attribute?",
        a: "o4",
        o: {
            o1: "Volume",
            o2: "progress",
            o3: "play/pause",
            o4: "All of the above"
        },
        level: "intermediate"
    },{
        q: "How do you properly create an image element in HTML?",
        a: "o2",
        o: {
            o1: "<image></image>",
            o2: "<img src='example.jpg' alt='An ExampleImage'>",
            o3: "<img/>",
            o4: "<img></img>"
        },
        level: "beginner"
    },{
        q: "What element is used to add a paragraph?",
        a: "o1",
        o: {
            o1: "<p></p>",
            o2: "<span></span>",
            o3: "<block></block>",
            o4: "<page></page>"
        },
        level: "beginner"
    },{
        q: "How do you create a html table element?",
        a: "o4",
        o: {
            o1: "<tr></tr>",
            o2: "<thead>",
            o3: "tbody>",
            o4: "<table></table>"
        },
        level: "intermediate"
    },{
        q: "Which of these elements gives you a numbered list?",
        a: "o2",
        o: {
            o1: "<li>",
            o2: "<ol>",
            o3: "<ul>",
            o4: "<dl>"
        },
        level: "beginner"
    },{
        q: "What are CSS selectors?",
        a: "o4",
        o: {
            o1: "The property allows you to visually manipulate an element",
            o2: "<element>Pen</element",
            o3: "<element> Pen <element />",
            o4: "HTML Elements which a set of styles applies to"
        },
        level: "intermediate"
    },{
        q: "What action does (body{background: 'blue'}) perform?",
        a: "o1",
        o: {
            o1: "Changes the fill of the body to a blue color",
            o2: "Changes the writeups in the body to blue color",
            o3: "Blues the entire browser",
            o4: "Makes the containers bluish"
        },
        level: "intermediate"
    },{
        q: "Margin-left: 10px, moves an element in which direction?",
        a: "o3",
        o: {
            o1: "10 degrees to the left",
            o2: "10px to the left",
            o3: "10px to the right",
            o4: "leftwards"
        },
        level: "intermediate"
    },{
        q: "The CSS transform property does what?",
        a: "o2",
        o: {
            o1: "To transfer an element",
            o2: "The transform property allows you to visually manipulate an element",
            o3: "Shifting elements out of the browser",
            o4: "Deleting transformed elements"
        },
        level: "intermediate"
    },{
        q: "z-index works only if one of the following is active, which is?",
        a: "o4",
        o: {
            o1: "Background",
            o2: "Colors",
            o3: "Grid-template-areas",
            o4: "Positioning"
        },
        level: "advanced"
    },{
        q: "Flexbox is activated on a container using what syntax?",
        a: "o1",
        o: {
            o1: "display: flex",
            o2: "display: flexBox",
            o3: "display: active",
            o4: "display: container"
        },
        level: "intermediate"
    },{
        q: "repeat(auto-fill, minmax(350px, 1fr)) is a syntax used in what CSS feature?",
        a: "o3",
        o: {
            o1: "Bootstrap",
            o2: "Flex Box",
            o3: "Grid",
            o4: "Background"
        },
        level: "advanced"
    },{
        q: "Which of the following is the correct way to add a font size of 2rem to this field (.container{background: 'blue'; color: 'white';})?",
        a: "o2",
        o: {
            o1: "fontSize: 2rem;",
            o2: "font-size: 2rem;",
            o3: "fontsize: 2rem",
            o4: "fontsize: 2rem;"
        },
        level: "intermediate"
    },{
        q: "transform: rotate(360deg); does what to a selector?",
        a: "o4",
        o: {
            o1: "Moves a selector 360 degrees to the right",
            o2: "Moves a selector 360 degrees to the left",
            o3: "Rotates a selector upwards",
            o4: "Spins a selector 360 degrees"
        },
        level: "intermediate"
    },{
        q: "What CSS position property makes an element stay in the same place even if the page is scrolled?",
        a: "o1",
        o: {
            o1: "fixed",
            o2: "relative",
            o3: "z-index",
            o4: "absolute"
        },
        level: "intermediate"
    },{
        q: "What fields are found in the CSS3 animation feature?",
        a: "o4",
        o: {
            o1: "Animation-name",
            o2: "Animation-duration",
            o3: "Animation-iteration",
            o4: "All of the above"
        },
        level: "intermediate"
    },{
        q: "How do you create a CSS background image?",
        a: "o2",
        o: {
            o1: "background: URL'sweet.jpeg'",
            o2: "background: url('sweet.jpg')",
            o3: "background-image = sweet.png",
            o4: "background = sweet.jpeg"
        },
        level: "intermediate"
    },{
        q: "What property is used to add a rounded borders?",
        a: "o1",
        o: {
            o1: "border-radius",
            o2: "border",
            o3: "border-box",
            o4: "border-bottom"
        },
        level: "intermediate"
    },{
        q: "How do you create a box-shadow?",
        a: "o4",
        o: {
            o1: "box-shadow: red",
            o2: "box-shadow = pink",
            o3: "shadow-box: 2px 2px 1px grey",
            o4: "box-shadow: 1px 1px 1px rgba(0,0,0,0.2)"
        },
        level: "advanced"
    },{
        q: "Text align property moves text in different directions except?",
        a: "o2",
        o: {
            o1: "left",
            o2: "top",
            o3: "right",
            o4: "center"
        },
        level: "beginner"
    },{
        q: "How do you add soursop to a fruits array?",
        a: "o4",
        o: {
            o1: "fruits = soursop",
            o2: "fruits = 'soursop'",
            o3: "fruits.add('soursop')",
            o4: "fruits.push('soursop')"
        },
        level: "advanced"
    },{
        q: "The following are array methods except?",
        a: "o1",
        o: {
            o1: "sprite()",
            o2: "pop()",
            o3: "map()",
            o4: "sort()"
        },
        level: "advanced"
    },{
        q: "What method listens to an event and handles the event?",
        a: "o3",
        o: {
            o1: "document.addElements",
            o2: "document.listen",
            o3: "addEventListener",
            o4: "querySelector"
        },
        level: "advanced"
    },{
        q: "Which method is capable of assessing any html element, classes and IDs?",
        a: "o2",
        o: {
            o1: "getElementsByClassName",
            o2: "querySelector",
            o3: "getElementsByTagName",
            o4: "getElementById"
        },
        level: "advanced"
    },{
        q: "Which of these is not a proper syntax for writing a function?",
        a: "o4",
        o: {
            o1: "function () {alert('Hello World')}",
            o2: "function greet() { return alert('Welcome John!, ready for your big day?')",
            o3: "const weather = () => alert('Its hazy today')",
            o4: "function = weather()"
        },
        level: "advanced"
    },{
        q: "What is the proper syntax of a constructor?",
        a: "o1",
        o: {
            o1: "function Name(fName, lName){this.firstName = fName; this.lastName = lName}",
            o2: "name{firstName : 'Mary', lastName : 'John'}",
            o3: "const name{firstName = 'John'; lastName = 'Doe'}",
            o4: "function name{firstName : 'George', lastName : 'Bush'}"
        },
        level: "advanced"
    },{
        q: "How do you call a function?",
        a: "o3",
        o: {
            o1: "function_name",
            o2: "--function_name",
            o3: "function_name()",
            o4: "function"
        },
        level: "intermediate"
    },{
        q: "What will be the output of this code: 'function multiply(a,b){return a * b}; multiply(15,8)'?",
        a: "o2",
        o: {
            o1: "'158'",
            o2: "120",
            o3: "150",
            o4: "100"
        },
        level: "intermediate"
    },{
        q: "What does parseInt function perform?",
        a: "o4",
        o: {
            o1: "It parses integers",
            o2: "Converting numbers to strings",
            o3: "Rounding numbers up to the nearest integer",
            o4: "Converts a string to an integer"
        },
        level: "intermediate"
    },{
        q: "How do you print out on the console?",
        a: "o1",
        o: {
            o1: "console.log('Hello World!')",
            o2: "console.log=('Hello World')",
            o3: "log('Hello World')",
            o4: "console('Hello World')"
        },
        level: "intermediate"
    },{
        q: "All these are Math objects except?",
        a: "o4",
        o: {
            o1: "Math.PI",
            o2: "Math.ceil",
            o3: "Math.floor",
            o4: "Math.around"
        },
        level: "intermediate"
    },{
        q: "Array.from() returns an object as?",
        a: "o2",
        o: {
            o1: "A Boolean",
            o2: "An Array",
            o3: "A Draft",
            o4: "A Function"
        },
        level: "intermediate"
    },{
        q: "Which of the following is the result of rounding 3.14159 using the Math.round()function to the nearest integer in JavaScript?",
        a: "o1",
        o: {
            o1: "3",
            o2: "3.1",
            o3: "3.14",
            o4: "3.142"
        },
        level: "intermediate"
    },{
        q: "Boolean (5 < 20) will return?",
        a: "o1",
        o: {
            o1: "true",
            o2: "yes",
            o3: "no",
            o4: "false"
        },
        level: "beginner"
    },{
        q: "All these are window object methods except?",
        a: "o2",
        o: {
            o1: "alert()",
            o2: "scrollX",
            o3: "confirm()",
            o4: "focus()"
        },
        level: "intermediate"
    },{
        q: "window.getComputedStyle() is used for?",
        a: "o4",
        o: {
            o1: "Returning a selection object",
            o2: "Computing styles",
            o3: "Computing range of numbers",
            o4: "Getting the current computed styles applied to an element"
        },
        level: "advanced"
    },{
        q: "What is a javascript class?",
        a: "o1",
        o: {
            o1: "A type of function initiated by a class keyword",
            o2: "Class is an organised group of elements",
            o3: "Components",
            o4: "Containers of various elements"
        },
        level: "intermediate"
    },{
        q: "All these are examples of arithmetic operators except?",
        a: "o3",
        o: {
            o1: "b = ++c",
            o2: "l = m + n",
            o3: "4 > -10",
            o4: "x = y + 4"
        },
        level: "intermediate"
    },{
        q: "What are javascript statements",
        a: "o2",
        o: {
            o1: "Scrolling the web browser",
            o2: "These are instructions to be executed by the web browser",
            o3: "Shifting elements out of the browser",
            o4: "Deleting scrolled elements"
        },
        level: "intermediate"
    },{
        q: "All these are ways of instantiating a javascript date method except?",
        a: "o4",
        o: {
            o1: "new Date(dateString)",
            o2: "new Date(milliseconds)",
            o3: "new Date()",
            o4: "new Day()"
        },
        level: "advanced"
    },{
        q: "[...num1, ...num2] is a ______",
        a: "o2",
        o: {
            o1: "Array Concatenation",
            o2: "Spread Operator",
            o3: "Deconstruction",
            o4: "Mutation"
        },
        level: "advanced"
    },{
        q: "Which of the following denote a pascal case when naming a variable",
        a: "o4",
        o: {
            o1: "first_Name",
            o2: "firstName",
            o3: "Firstname",
            o4: "FirstName"
        },
        level: "advanced"
    },{
        q: "An 'IIFEs' means",
        a: "o3",
        o: {
            o1: "Invokable Includes Fixed Expressions",
            o2: "Immensely Invoking Function Expressions",
            o3: "Immediately Invokable Function Expressions",
            o4: "Immediately Invokable Fixed Expressions"
        },
        level: "advanced"
    },{
        q: "The following are Array methods except",
        a: "o4",
        o: {
            o1: "sort()",
            o2: "filter()",
            o3: "join()",
            o4: "occur()"
        },
        level: "advanced"
    },{
        q: "console.log(document.form) returns ?",
        a: "o3",
        o: {
            o1: "Array List",
            o2: "Node Collection",
            o3: "HTML Collection",
            o4: "Node Type"
        },
        level: "advanced"
    },{
        q: "Which of the following is not an HTML5 tag",
        a: "o1",
        o: {
            o1: "<side>",
            o2: "<article>",
            o3: "<section>",
            o4: "<main>"
        },
        level: "beginner"
    },{
        q: "What does the 'display: block' do in CSS",
        a: "o1",
        o: {
            o1: "Make an element occupy full width",
            o2: "Breaks an element to the next line",
            o3: "Change the character to block level",
            o4: "Align it with the next element"
        },
        level: "intermediate"
    },{
        q: "All of the following are ways to change content in HTML through Javascript except?",
        a: "o4",
        o: {
            o1: "textContent",
            o2: "innerText",
            o3: "innerHTML",
            o4: "textHTML"
        },
        level: "advanced"
    },{
        q: "An Object literal is written with a/an?",
        a: "o4",
        o: {
            o1: "parentheses",
            o2: "square brackets",
            o3: "double quotes",
            o4: "curly braces"
        },
        level: "advanced"
    },{
        q: "Which of the following is not an event in Javascript",
        a: "o2",
        o: {
            o1: "mousedown",
            o2: "buttonup",
            o3: "focusout",
            o4: "keydown"
        },
        level: "advanced"
    },{
        q: "Which of the following is not a way to empty an array",
        a: "o1",
        o: {
            o1: "Array.pop(all)",
            o2: "Array = []",
            o3: "Array.length = 0",
            o4: "Array.splice(0, Array.length)"
        },
        level: "advanced"
    },{
        q: "How do you select all children in a div",
        a: "o4",
        o: {
            o1: "div < all",
            o2: "div < *",
            o3: "div + all",
            o4: "div > *"
        },
        level: "intermediate"
    },{
        q: "Clicking a link that leads to a new tab, the target must be set as?",
        a: "o2",
        o: {
            o1: "_route",
            o2: "_blank",
            o3: "_newTab",
            o4: "_change"
        },
        level: "intermediate"
    },{
        q: "How do you create an HTML element from javascript",
        a: "o3",
        o: {
            o1: "createDiv",
            o2: "newElement",
            o3: "createElement",
            o4: "nextDiv"
        },
        level: "advanced"
    },{
        q: "Pseudo classes can be selected in CSS using",
        a: "o1",
        o: {
            o1: "::",
            o2: "->",
            o3: "--",
            o4: ":"
        },
        level: "advanced"
    },{
        q: "Which of the following creates spacing within an element",
        a: "o3",
        o: {
            o1: "margin",
            o2: "gap",
            o3: "padding",
            o4: "spacing"
        },
        level: "intermediate"
    },{
        q: "'firstName.charAt(firstName.length - 1)' evaluates to?",
        a: "o3",
        o: {
            o1: "Get first character",
            o2: "Get middle character",
            o3: "Get last character",
            o4: "Get random character"
        },
        level: "advanced"
    },{
        q: "The following tags are not self-closing except",
        a: "o2",
        o: {
            o1: "<p>",
            o2: "<img>",
            o3: "<div>",
            o4: "<header>"
        },
        level: "intermediate"
    },{
        q: "In CSS, one of the following can be used to make an element a perfect circle",
        a: "o3",
        o: {
            o1: "Translate: 50% 50%",
            o2: "corner: rounded",
            o3: "border-radius: 50%",
            o4: "box-sizing: border-box"
        },
        level: "intermediate"
    },{
        q: "Which CSS property is used to control underline on an anchor tag",
        a: "o1",
        o: {
            o1: "text-decoration",
            o2: "link-style",
            o3: "text-align",
            o4: "link-decoration"
        },
        level: "intermediate"
    },{
        q: "Which statement cannot be used to re-declare a variable in javascript",
        a: "o1",
        o: {
            o1: "const",
            o2: "let",
            o3: "var",
            o4: "none of the above"
        },
        level: "advanced"
    },{
        q: "All are javascript data types except",
        a: "o4",
        o: {
            o1: "Array",
            o2: "Boolean",
            o3: "Symbol",
            o4: "List"
        },
        level: "intermediate"
    },{
        q: "'var js = 10; js *= 5' evaluates to?",
        a: "o4",
        o: {
            o1: "15",
            o2: "150",
            o3: "5",
            o4: "50"
        },
        level: "advanced"
    },{
        q: "DOM stands for?",
        a: "o1",
        o: {
            o1: "Document Object Model",
            o2: "Document Oral Manager",
            o3: "Data Object Model",
            o4: "Data Oriented Model"
        },
        level: "beginner"
    },{
        q: "Audios are played in HTML using what tag?",
        a: "o2",
        o: {
            o1: "<mp4>",
            o2: "<audio>",
            o3: "<play>",
            o4: "none of the above"
        },
        level: "beginner"
    },{
        q: "The arrow function was introduced in?",
        a: "o1",
        o: {
            o1: "ES6",
            o2: "ES5",
            o3: "ES7",
            o4: "ESCMAS 4"
        },
        level: "intermediate"
    },{
        q: "What is the <em> tag for?",
        a: "o4",
        o: {
            o1: "bold the text",
            o2: "line between text",
            o3: "nest the text",
            o4: "italicize the text"
        },
        level: "beginner"
    },{
        q: "One of the following checks to see if all the elements in an array matches the given criteria",
        a: "o4",
        o: {
            o1: "some()",
            o2: "join()",
            o3: "all()",
            o4: "every()"
        },
        level: "advanced"
    },{
        q: "_______ is a CSS framework.",
        a: "o1",
        o: {
            o1: "Tailwind",
            o2: "Angular",
            o3: "MongoDB",
            o4: "Python"
        },
        level: "intermediate"
    },{
        q: "How do you specify the rest of the screen in HTML",
        a: "o4",
        o: {
            o1: "using +",
            o2: "using &",
            o3: "using #",
            o4: "using *"
        },
        level: "beginner"
    },{
        q: "Evaluate this function: 'let Array = [200, 40, 122, 209, 170, 580]; console.log(Array[-1])' ",
        a: "o3",
        o: {
            o1: "40",
            o2: "209",
            o3: "580",
            o4: "200"
        },
        level: "advanced"
    },{
        q: "Which of these is an attribute of an <input> tag?",
        a: "o1",
        o: {
            o1: "placeholder",
            o2: "part",
            o3: "label",
            o4: "target"
        },
        level: "intermediate"
    },{
        q: "Array method 'unshift()' performs?",
        a: "o4",
        o: {
            o1: "Takes off from the ending index",
            o2: "Add on to the ending index",
            o3: "Takes off from the front",
            o4: "Add an item to the beginning of an array"
        },
        level: "advanced"
    },{
        q: "_______ is the process of moving function declarations to the top and it is done automatically by the Javascript engine",
        a: "o2",
        o: {
            o1: "Manipulation",
            o2: "Hoisting",
            o3: "Props",
            o4: "Switches"
        },
        level: "advanced"
    },{
        q: "What does CSS stands for",
        a: "o2",
        o: {
            o1: "Cascading System Styling",
            o2: "Cascading Style Sheet",
            o3: "Custom Style Setting",
            o4: "Creative Style Sheet"
        },
        level: "beginner"
    },{
        q: "Which of the following is not a comparison operator?",
        a: "o1",
        o: {
            o1: "=",
            o2: ">",
            o3: "<",
            o4: "!="
        },
        level: "intermediate"
    },{
        q: "What tag plays video files in HTML",
        a: "o2",
        o: {
            o1: "<mp4>",
            o2: "<video>",
            o3: "<media>",
            o4: "<file>"
        },
        level: "beginner"
    },{
        q: "Which of the following transform property lifts an element upwards",
        a: "o3",
        o: {
            o1: "TranslateX(-30)",
            o2: "TranslateY(30)",
            o3: "TranslateY(-30)",
            o4: "TranslateX(30)"
        },
        level: "advanced"
    },{
        q: "What HTML tag is used for maps",
        a: "o2",
        o: {
            o1: "<map>",
            o2: "<iframe>",
            o3: "<maps>",
            o4: "<svg>"
        },
        level: "intermediate"
    },{
        q: "A javascript array uses one of the following",
        a: "o3",
        o: {
            o1: "z = x(i)",
            o2: "z = x{i}",
            o3: "z = x[i]",
            o4: "z = x<i>"
        },
        level: "advanced"
    },{
        q: "On what data type can the map function be done on?",
        a: "o1",
        o: {
            o1: "Arrays",
            o2: "Objects",
            o3: "Symbols",
            o4: "String"
        },
        level: "advanced"
    },{
        q: "An IF statement is written in javascript using what syntax",
        a: "o4",
        o: {
            o1: "if i==2 then;",
            o2: "if (i)==2",
            o3: "{i == 2} if",
            o4: "if (i == 2) { alert('correct')}"
        },
        level: "intermediate"
    },{
        q: "What is used to comment in javascript?",
        a: "o1",
        o: {
            o1: "//",
            o2: "<--",
            o3: "/*",
            o4: "/"
        },
        level: "intermediate"
    },{
        q: "What is an alternative for If and else if statements",
        a: "o3",
        o: {
            o1: "loop",
            o2: "if",
            o3: "switch",
            o4: "flips"
        },
        level: "intermediate"
    },{
        q: "The javascript 'setAttribute()' accepts how many parameters",
        a: "o2",
        o: {
            o1: "1",
            o2: "2",
            o3: "3",
            o4: "4"
        },
        level: "intermediate"
    },{
        q: "Evaluate the following; 'val = 12 % 4'",
        a: "o3",
        o: {
            o1: "3",
            o2: "16",
            o3: "0",
            o4: "4"
        },
        level: "intermediate"
    },{
        q: "The sort() array method was introduced in?",
        a: "o1",
        o: {
            o1: "ES6",
            o2: "Javascript Version 4",
            o3: "ES5",
            o4: "ES7"
        },
        level: "intermediate"
    },{
        q: "The <title> tag is inserted in what part of an HTML document?",
        a: "o2",
        o: {
            o1: "<script>",
            o2: "<head>",
            o3: "<body>",
            o4: "<meta>"
        },
        level: "beginner"
    },{
        q: "Which of the following changes the font in CSS?",
        a: "o2",
        o: {
            o1: "font-face",
            o2: "font-family",
            o3: "font-type",
            o4: "font-style"
        },
        level: "beginner"
    },{
        q: "All are types of Pop up boxes available in Javascript except",
        a: "o1",
        o: {
            o1: "Submit",
            o2: "Alert",
            o3: "Confirm",
            o4: "Prompt"
        },
        level: "beginner"
    },{
        q: "What are the two basic groups of data types in JavaScript?",
        a: "o4",
        o: {
            o1: "Primitive and Assertive",
            o2: "Reference and Digital",
            o3: "Finite and Global",
            o4: "Primitive and Reference"
        },
        level: "intermediate"
    }
])


export default defineComponent({
    components: { NPopconfirm, NModal, NCard },
    setup() {
        const activeQuestion = ref(0);
        const router = useRouter();
        const startGame = ref(true);
        const Play = () => (startGame.value = true);
        const selectedAnswer = ref("null");
        const showCorrectModal = ref(false);
        const showWrongModal = ref(false);
        const dialog = useDialog();

        return {
            startGame,
            activeQuestion,
            questionNAnswers,
            selectedAnswer,
            showCorrectModal,
            showWrongModal,

            Play,
            goBack: () => {
                router.go(-1);
            },
            //next question
            nextCard: () => {
                //showAnswer.value = false;
                const activeQuestionCount = activeQuestion.value + 1;
                activeQuestion.value = questionNAnswers.length === activeQuestionCount ? questionNAnswers.length - 1 : activeQuestionCount;
            },

            //previous questions
            previousCard: () => {
                //showAnswer.value = false;
                activeQuestion.value = activeQuestion.value === 0 ? 0 : activeQuestion.value - 1;
            },
            checkResult: (elem: any, answer: any) => {
                selectedAnswer.value = elem.target.value;
                if(elem.target.value === answer){
                    showCorrectModal.value = true;
                    showWrongModal.value = false;
                
                }else {
                    showCorrectModal.value = false;
                    showWrongModal.value = true;
                }
                
            },closeModal: () => {
                showCorrectModal.value = false;
                showWrongModal.value = false;
            }, handleSuccess () {
                dialog.success({
                title: '',
                content: 'Great job!',
                positiveText: 'Bravo!',
            })
      },
        };
    },
});

</script>
<template>
    <div>
        <NModal :show="showCorrectModal">
            <NCard class="retry-card" size="small">
                <div>
                    <span class="thumbs">👍</span>
                    <h1 class="text-size-40px font-500">Great job! </h1>
                    <button class="success-btn" @click="closeModal()">CONTINUE</button>
                </div>
            </NCard>
        </NModal>
    </div>
     <div>
        <NModal :show="showWrongModal">
            <NCard class="retry-card" size="small">
                <div>
                    <span class="thumbs">👏</span>
                    <h1 class="text-size-40px font-500">Ouch!, don't worry, you can try again.</h1>
                    <button class="try-again-btn" @click="closeModal()">TRY AGAIN</button>
                </div>
            </NCard>
        </NModal>
    </div>
    <div class="relative p-50px qanda-game">
        <NPopconfirm @positive-click="goBack()" placement="bottom-end">
            <template #trigger>
                <button class="exit-btn top-0 right-0 absolute p-10px rounded-md dark:bg-gray-700 hover:dark:bg-[var(--primaryColor)] bg-gray-300 hover:bg-[var(--primaryColor)]">
                    Exit Test
                </button>
            </template>
            Are you sure you want to Exit?
        </NPopconfirm>
        <div v-show="!startGame" class="max-w-800px w-[100%] mx-auto flex flex-col items-center">
            <h1 class="text-size-60px font-700">Quiz Game</h1>
            <div class="flex flex-col gap-30px mt-50px">
                <div class="game-button bg-emerald-500" @click="Play()">Play</div>
                <div class="game-button bg-light-blue-600">Ranking</div>
            </div>
        </div>
        <div v-for="(questions, index) in questionNAnswers" :class="{ active: activeQuestion === index, left: index < activeQuestion, right: index > activeQuestion }" :key="index" v-show="startGame" class="max-w-800px w-[100%] mx-auto flex flex-col items-center question">
            <div class="my-20px font-700 text-size-30px">{{ questions.q }}</div>
            <div class="question-option-wrapper">
                <div class="result-btn"><button  @click="checkResult($event, questions.a)" value="o1" class="btn result-checker">{{ questions.o.o1 }}</button></div>
                <div class="result-btn"><button  @click="checkResult($event, questions.a)" class="btn result-checker" value="o2">{{ questions.o.o2 }}</button></div>
                <div class="result-btn"><button  @click="checkResult($event, questions.a)" class="btn result-checker" value="o3">{{ questions.o.o3 }}</button></div>
                <div class="result-btn"><button  @click="checkResult($event, questions.a)" class="btn result-checker" value="o4">{{ questions.o.o4 }}</button></div>
            </div>
            <!-- <div class="check-result">
                <button class="result">SUBMIT</button>
            </div> -->
            <!-- <div class="navigation flex py-20px items-center gap-10px">
              <GameButton class="bg-gray-500 hover:bg-gray-600 text-gray-50" @click="previousCard()"> Previous </GameButton>
              <div>{{ questionNAnswers.length > 0 ? activeQuestion + 1 : 0 }}/ {{ questionNAnswers.length }}</div>
              <GameButton class="bg-gray-500 hover:bg-gray-600 text-gray-50" @click="nextCard()"> Next </GameButton>
            </div> -->
        </div>
    </div>
</template>

<style lang="scss">
.retry-card {
    max-width: 500px;
    height: 400px;
    border-radius: 30px;
    justify-content: center;
    text-align: center;
    vertical-align: middle;
}
.thumbs {
    text-align: center;;
    font-size: 70px;
}
.success-btn,
.try-again-btn {
    background-color: #90D530;
    width: 200px;
    height: 60px;
    border-radius: 45px;
}
// .question {
//     @apply absolute opacity-0 top-0 left-0 h-[100%] w-[100%];
//     font-size: 1.5em;
//     transform: translateX(50%) rotateY(-20deg);
//     transition: transform 0.4s ease, opacity 0.4s ease;
// }
.qanda-game {
    .game-button {
        @apply w-300px px-30px py-15px text-size-30px text-gray-50 font-800 rounded-md cursor-pointer relative text-center select-none;
        &:before {
            content: "";
            background-color: rgba(0, 0, 0, 0.1);
            @apply rounded-md duration-100 absolute top-0 left-0 h-[100%] w-[100%];
        }
        &:hover {
            &:before {
                background-color: rgba(0, 0, 0, 0);
            }
        }
        &:active {
            &:before {
                background-color: rgba(255, 255, 255, 0.542);
            }
        }
    }

    .question-option-wrapper {
        @apply flex flex-wrap w-[100%] gap-15px;
        

        & > * {
            flex: 1 1 300px;
            @apply flex justify-center;
            & > * {
                @apply bg-[#3498DB] px-15px py-15px rounded-md w-[100%] text-size-20px text-center font-600 cursor-pointer text-gray-50 hover:bg-[#2581bf];
            }
        }

        .btn {
            width: 300px;
            height: 60px;
            background-color: #d5c830;
            border-radius: 45px;

            &:hover {
                background-color: #9700a3;
            }

        }

        .result-btn {
            text-align: center;
            justify-content: center;
        }

    }

    
}

.exit-btn {
    background-color: #D5303d;
    text-transform: uppercase;
    border-radius: 40px;
    width: 160px;
    height: 55px;

    &:hover {
        background-color: #00A397;
    }
}
</style>