<script lang="ts" setup>
import { ipcRenderer } from "electron";
import DonateComponent from "@/components/Donate/Donate.vue";
import Divider from "@/components/Divider/Divider.vue";

const clickLink = (link: string, newWindow = false, title = "TeachComp") => {
    let params: any = { link };
    params.title = title;
    if (newWindow) params["windowed"] = true;
    ipcRenderer.send("clickExternalLink", params);
};
</script>

<template>
    <!-- <div class="h-[100%] p-20px overflow-y-auto overflowing-div scroll-bar-sm">  
    </div> -->
    <div class="desktop">
        <div class="content">
            
        </div>
    </div>
</template>
<style lang="css">
.desktop {
  -webkit-transform-origin: 0 0;
  transform-origin: 0 0;
  -webkit-transform: scale(.6) translate(-50%); /* Scaled down for a better Try-it experience (change to 1 for full scale) */
  transform: scale(.6) translate(-50%); /* Scaled down for a better Try-it experience (change to 1 for full scale) */
  /* left: 50%; */
  position: absolute;
  width: 600px;
  height: 1000px;
  border-radius: 6px;
  border-style: solid;
  border-color: black;
  border-width: 24px 24px 80px;
  background-color: black;

}

/* The keyboard of the laptop */
/* .desktop:after {
  content: '';
  display: block;
  position: absolute;
  width: 1600px;
  height: 60px;
  margin: 80px 0 0 -110px;
  background: black;
  border-radius: 6px;
} */

/* The top of the keyboard */
/* .desktop:before {
  content: '';
  display: block;
  position: absolute;
  width: 250px;
  height: 30px;
  bottom: -110px;
  left: 50%;
  -webkit-transform: translate(-50%);
  transform: translate(-50%);
  background: #f1f1f1;
  border-bottom-left-radius: 5px;
  border-bottom-right-radius: 5px;
  z-index: 1;
} */

/* The screen (or content) of the device */
/* .desktop .content {
  width: 600px;
  height: 1000px;
  overflow: hidden;
  border: none;
} */

</style>
