<script lang="ts" setup>
import { ipcRenderer } from "electron";
import DonateComponent from "@/components/Donate/Donate.vue";
import Divider from "@/components/Divider/Divider.vue";

const clickLink = (link: string, newWindow = false, title = "Teachcomp") => {
    let params: any = { link };
    params.title = title;
    if (newWindow) params["windowed"] = true;
    ipcRenderer.send("clickExternalLink", params);
};
</script>

<template>
    <div class="h-[100%] p-20px overflow-y-auto overflowing-div scroll-bar-sm">
        <div class="max-w-700px w-[100%] mx-auto">
            <div class="flex justify-center">
                <img class="mx-10px" src="./../../assets/logo.png" width="140" />
            </div>
            <h1 class="text-size-34px font-700 text-center py-30px">About the Application</h1>
        </div>
        <div class="max-w-700px w-[100%] mx-auto">
            <div class="text-size-18px leading-normal">
                <div class="mb-20px">
                    <div>
                        <span class="text-[var(--primaryColor)] font-600">"Teachcomp"</span> 
                        

                        <br /><br />
                        Teachcomp is an inclusive Computing Labouratory for helping primary and secondary teachers teach computing/coding at school.
                    </div>
                    <Divider />
                    <!-- <div>
                        <img
                            class="rounded-md float-left mx-10px cursor-pointer"
                            src="./../../assets/images/me.png"
                            width="100"
                            @click="clickLink(`https://teachcomp.crystaledtech.com`, true, 'Teachcomp')"
                        />
                        Hi! I am
                        <span @click="clickLink(`https://teachcomp.crystaledtech.com`, true, 'Teachcomp')" class="cursor-pointer hover:underline text-[var(--primaryColor)]">
                            <b>Teachcomp</b>
                        </span>
                        
                    </div> -->

                    <Divider />
                </div>
            </div>
        </div>
        <DonateComponent :textWidth="700" />
        
       
    </div>
</template>
