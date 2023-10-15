<script lang="ts" setup>
// import ProjectLessonChip from "@/components/ProjectLessonChips/ProjectLessonChip.vue";
import ProjectOverviewDescription from "@/components/ProjectOverviewDescription/ProjectOverviewDescription.vue";
import { useRouter } from "vue-router";
import { NTabs, NTabPane, useMessage } from "naive-ui";
import { reactive, computed } from "vue";
import { useRoute } from "vue-router";


const message = useMessage();

//composition api for route and router
const route = useRoute();
const router = useRouter();

//get the project id from localstorage
const projectid = JSON.stringify(localStorage.getItem("projectId"));

//Tab toggle state (false by default)
const tabState = reactive({
    disabled: true
})

//Action for enabling the lesson tab.
const toggleTab =  () => {
    tabState.disabled = false;
}

//select route
async function selectRoute(path: string) {
    await router.push(path);
}

const goBack = () => {
    router.go(-1);
};

const comingSoon = () => { 
    message.success("Coming Soon!");
}

//static project overview data
const projectsOverview: Array<any> = [{
    projectOverviewId: 1,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to use the HTML <h1>, <h2>, <h3>, <h4>, <h5>, <h6>, and <p> tags to add headings and paragraphs to their web page.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 2,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to use the HTML <img /> tag to add image(s) to their webpage.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 3,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to use the HTML <a /> tag to add a link to their webpage.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 4,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to create a table using the HTML table tags.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 5,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to create an Unordered list using the <ul> tags.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 6,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to create an Ordered list using the <ol> tags.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 7,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to create web forms using the HTML Form tags.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 8,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to create a survey form using the HTML form radio and checkbox types.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 9,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to create a drop-down select list using the HTML select tags.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 10,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to create a feedback form using the HTML textarea tag.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 11,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to style the About-Me Webpage they created earlier using CSS Font and Text styles.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 12,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to style the image gallery they created earlier using CSS.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 13,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to style the link on the Webpage they created earlier using CSS.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 14,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to style an HTML table using CSS.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 15,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to style an Unordered list using CSS.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 15,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to style an Ordered list using CSS.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 16,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to style a web form using CSS.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 17,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to apply CSS styles to a radio and checkbox.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 18,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to style a drop-down list using CSS.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 19,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to style a textarea element using CSS.",
        scaffoldingMethod: "Personalized instruction and step-by-step guidance",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
        ],
        colorScheme: {
            Background: "colorscheme1",
            Wrapper: "colorscheme1",
            thirdColor: "colorscheme1",
            fourthColor: "colorscheme1"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 111,
    overviewTab: {
        lessons: 1,
        interest: "Creative Programming",
        duration: "30 min",
        learningObjectives: "After developing this project, learners will learn to use the <canvas> element and JavaScript to draw a triangle.",
        scaffoldingMethod: "Pair programming/peer instruction",
        projectHeroImageLarge: "Triangle_banner.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML5 Canvas",
            "CSS",
            "JavaScript"
        ],
        colorScheme: {
            Background: "#E6C905",
            Wrapper: "#485461",
            thirdColor: "#503CD1",
            fourthColor: "#F33D13"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: "2",
    overviewTab: {
        lessons: 1,
        interest: "Creative Programming",
        duration: "30",
        learningObjectives: "After developing this project, learners will learn to use the <canvas> element and javascript to draw a Square.",
        scaffoldingMethod: "Pair programming/peer instruction",
        projectHeroImageLarge: "https://res.cloudinary.com/cprojects/image/upload/v1669036042/TeachComp/shapes/Square_d8x5e6.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)"
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "html",
            "css",
            "javascript",
            "client application (browser)"
        ],
        colorScheme: {
            Background: "#E6C905",
            Wrapper: "#485461",
            thirdColor: "#503CD1",
            fourthColor: "#F33D13"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: "3",
    overviewTab: {
        lessons: 1,
        interest: "Creative Programming",
        duration: "30",
        learningObjectives: "After developing this project, learners will learn to use the <canvas> element and javascript to draw a Circle.",
        scaffoldingMethod: "Pair programming/peer instruction",
        projectHeroImageLarge: "https://res.cloudinary.com/cprojects/image/upload/v1669036042/TeachComp/shapes/circle_bqm5ox.svg",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)"
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "html",
            "css",
            "javascript",
            "client application (browser)"
        ],
        colorScheme: {
            Background: "#E6C905",
            Wrapper: "#485461",
            thirdColor: "#503CD1",
            fourthColor: "#F33D13"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 4,
    overviewTab: {
        lessons: 1,
        interest: "Creative Programming",
        duration: "45 min",
        learningObjectives: "After developing this project, learners will learn to use the <canvas> element and JavaScript to create a Hamburger.",
        scaffoldingMethod: "Pair programming/peer instruction",
        projectHeroImageLarge: "Hamburger-banner.png",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)"
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML5 Canvas",
            "CSS",
            "JavaScript",
        ],
        colorScheme: {
            Background: "#E6C905",
            Wrapper: "#485461",
            thirdColor: "#503CD1",
            fourthColor: "#F33D13"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
},{
    projectOverviewId: 5,
    overviewTab: {
        lessons: 1,
        interest: "Web Programming",
        duration: "20 min",
        learningObjectives: "After developing this project, learners will learn to add the H1-H6 tags to a Web page.",
        scaffoldingMethod: "Pair programming/peer instruction",
        projectHeroImageLarge: "H-Tags-banner.png",
        projectRequirements: [
            "1 - Teachcomp code editor + Live Preview Screen (already built into the app)",
        ],
        features: [
            "feature 1",
            "feature 2",
            "feature 3",
        ],
        guidelines: [
            "1 - To start, find and un-zip the starter folder and select the 'sign-up-form' folder.",
            "2 - Duplicate the project starter folder and give it a new name before starting, to enable other students to use the same project going forward. \n Note: You can name the duplicated starter folder with your name or group name to enable you to keep track of your progress and continue at a later time.",
            "3 - Use your preferred code editor (VSCode is recommended) to open the starter project."
        ],
        projectTechnologies: [
            "HTML",
            "CSS",
        ],
        colorScheme: {
            Background: "#E6C905",
            Wrapper: "#485461",
            thirdColor: "#503CD1",
            fourthColor: "#F33D13"
        },
    }, 
    lessonsTab: {
        lessonChips: [{
                lessonChipId: "1",
                lessonChipTitle: "Lesson 1",
                lessonChipBackgroundColor: "#898989"
            },{
                lessonChipId: "2",
                lessonChipTitle: "Lesson 2",
                lessonChipBackgroundColor: "#898989"
            },
        ]
    }
}]

//computed values
// const projectoverviewchips = computed(() => projectsOverview.filter((value) => value.projectOverviewId == route.params.projectid).map(val => val.lessonsTab.lessonChips)[0])
const projectoverviewdescription = computed(() =>  projectsOverview.filter((value) => value.projectOverviewId == route.params.projectid).map(val => val.overviewTab));

</script>

<template>

  <div  v-for="(value, index) in projectoverviewdescription" style="margin-bottom: 16px" :key="index"  class="">
    <div title="Tab Header Image"  class="tab-header-image" :style="{ backgroundImage: `url(${require('@/assets/images/banners-thumbnails/' + value.projectHeroImageLarge)})` }"></div>
    <NTabs size="large" type="line" animated class="">   
        <NTabPane name="overview" tab="Project Overview" class="tab">
            <ProjectOverviewDescription 
                :learningObjectives="value.learningObjectives" 
                :scaffoldingMethod="value.scaffoldingMethod" 
                :projectRequirements="value.projectRequirements"
                :project-technologies="value.projectTechnologies"
                :lessons="value.lessons"
                :interest="value.interest"
                :duration="value.duration"   
                :key="index" 
            />
           
            <div class="start-lesson">
                 <button  @click="selectRoute('/projects/steps/')" class="lesson-btn">Start Project</button>
            </div>

            <div class="start-lesson">
                 <button  @click="comingSoon()" class="video-btn">Watch Video</button>
            </div>

            <div>
                 <button  @click="selectRoute('/')" class="back-btn"> Back</button>
            </div> 
        </NTabPane> 
        <!-- <NTabPane :disabled="tabState.disabled" name="lessons" tab="Lessons" class="projectLessonTab tab">  
            <ProjectLessonChip v-for="(value, index) in projectoverviewchips" :lesson-chip-title="value.lessonChipTitle" :lesson-chip-background-color="value.lessonChipBackgroundColor" :lesson-selected-project-overview-id="projectid"  :lesson-chip-id="value.lessonChipId" :key="index"/>
        </NTabPane> -->
    </NTabs>
  </div>
</template>
<style scoped>
.allTabs {
    height: 100%;
    position: relative;
}

.tab-header-image {
    padding: 105px;
    position: relative;
    background-position-x: center;
    background-position-y: top;
}
.projectLessonTab {
    display: flex;
    justify-content: center;
    vertical-align: middle;
    gap: 30px;
    flex-wrap: wrap;
    position: relative;
}


.lesson-btn {
    background-color: #05E6C9;
    border-radius: 45px;
    padding: 8px;
    height: 45px;
    width: 150px;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    font-weight: 300;
    color: #121212;
    box-shadow: 0px 8px 15px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease 0s;
    cursor: pointer;
    outline: none;
}
.video-btn {
    background-color: #FADF24;
    border-radius: 45px;
    padding: 8px;
    height: 45px;
    width: 150px;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    font-weight: 300;
    color: #121212;
    box-shadow: 0px 8px 15px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease 0s;
    cursor: pointer;
    outline: none;
}

.lesson-btn:hover {
   background-color: #9700a3;
   box-shadow: 0px 8px 15px rgba(0, 0, 0, 0.1);
   color: #fff;
   transform: translateY(-7px);
}
.start-lesson {
   float: right;
   margin-right: 40px;
   
}

.back-btn {
    border: 2px solid #05E6C9;
    margin-left: 20px;
    width: 120px;
    height: 40px;
    border-radius: 40px;
}
</style>
