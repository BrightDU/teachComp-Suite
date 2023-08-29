<script lang="ts" setup>


const overview = defineProps({  
   lessons: Number,
   interest: String,
   duration: String,
   learningObjectives: String,
   scaffoldingMethod: String,
   projectRequirements: Array,
   features: Array,
   guidelines: Array,
   projectTechnologies: Array,
   colorScheme: Object
})



</script>

<template>
    <div class="overview">
        <div class="first-col">
            <div>
                <h2 class="headr">Learning Objective(s)</h2>
                <p>{{ learningObjectives }}</p>
            </div>
             <br>
             <br>
             <div class="sub-first-col">
                <div>
                    <h2 class="headr">Scaffolding Method</h2>
                    <p>{{ scaffoldingMethod }}</p>
                </div>
                <div>
                    <h2 class="headr">Project Requirements</h2>
                    <ul>
                        <li v-for="(requirement, index) in overview.projectRequirements" :key="index">{{ requirement }}</li>
                    </ul>
                </div>
            <br>
            <br>
             </div>
             <!-- <div class="guidelines">
                <h2 class="headr">Guidelines</h2>
                <ul type="1">
                    <li v-for="(guide, index) in guidelines" :key="index">{{ guide }}</li>
                </ul>
            </div> -->
        </div>
        <br>
        <br>
        <br>
        <br>
        <div class="second-col">
            <div class="top-summary">
                <!-- <div>
                    <h2 class="headr">Steps</h2>
                    <p>{{ lessons }}</p>
                </div> -->
                <div>
                    <h2 class="headr">Interest</h2>
                    <p>{{ interest }}</p>
                </div>
                <div>
                    <h2 class="headr">Duration</h2>
                    <p>{{ duration }}</p>
                </div>
            </div>
            <br>
            <br>
             <div class="technologies">
                <h2 class="headr">Technologies</h2>
                <ol type="1">
                    <li v-for="(value, index) in overview.projectTechnologies" :key="index">{{ " - " + value }}</li>
                </ol>
            </div>
            <!-- <div class="colorPalette">
                <h3>Color Palette</h3>
                <div>

                </div>
            </div> -->
            <!-- <div class="features">
                <h3>Features</h3>
            </div> -->
        </div>
        <br>
        <br>
        <br>
        <br>
    </div>
</template>
<style>
    .overview {
        display: flex;
        justify-content: center;
        align-content: center;
        margin: 20px;
    }
    .top-summary {
        display: flex;
        gap: 50px;
        flex-wrap: wrap;
        
    }
    .first-col {
        /* //padding: 20px 60px 60px 60px; */
        width: 70%;
    }
    .second-col {
        width: 30%;
        margin: 30px;
    }
    .sub-first-col {
        display: flex;
        flex-direction: row;
        gap: 40px;
    }
    .headr {
        color: #00a397;
    }
</style>
