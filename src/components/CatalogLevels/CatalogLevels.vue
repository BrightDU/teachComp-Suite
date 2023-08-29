<script lang="ts" setup>
    import { useRouter } from "vue-router";
    
    const router = useRouter();
    
    const selectLevel = async (path: string, level: string) => {
        localStorage.setItem("level-selected", level);
        await router.push(path);
    };
    </script>
    
    <template>
        <div>
            <button class="back-to-projects-btn">Back to Projects</button>
        </div>
        
        <div class="levels">
            <div class="btn" @click="selectLevel('/home', 'all-levels')">
            <h1>All Levels</h1>
                Grade 1 - Grade 12
            </div>
            <div class="btn" @click="selectLevel('/home', 'beginner')">
                <h1>Beginners</h1>
                 Grade 1 - Grade 3
            </div>
            <div class="btn" @click="selectLevel('/home', 'intermediate')">
                <h1>Intermediate</h1>
                 Grade 3 - Grade 7
            </div>
            <div class="btn" @click="selectLevel('/home', 'advanced')">
                <h1>Advanced</h1>
                 Grade 7 - Grade 12
            </div>
        </div>
    </template>
    
    <style lang="css">
    .levels {
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
    }
    .btn {
        border: solid #FADF24;
        width: 600px;
        height: 58px;
        background-color: transparent;
        align-items: center;
        justify-content: center;
        margin: 10px 0 10px 0;
    }
    .btn:hover {
        background-color: #03A08E;
        border: 0.5px solid transparent;
    }
    .back-to-projects-btn {
        align-items: flex-start;
        border-radius: 45px;
        background-color: #03A08E;
        text-transform: uppercase;
        box-shadow: 0px 9px 15px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease 0s;
        cursor: pointer;
        margin-top: 50px;
        padding: 10px;
    }
    .back-to-projects-btn {
        background-color: #9700a3;
        box-shadow: 0px 8px 15px rgba(0, 0, 0, 0.1);
        color: #fff;
        transform: translateY(-7px);
    }
   
    </style>
    