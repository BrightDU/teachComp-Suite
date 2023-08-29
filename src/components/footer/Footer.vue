<script lang="ts" setup>
// import { computed } from "vue";
import { useStore } from "vuex";
import LeftSideFooter from "@/components/footer/LestSideFooter/LeftSideFooter.vue";


const store = useStore();

</script>
<template>
    <div>
        <div class="flex justify-between whitespace-nowrap items-center">
            <div class="select-none w-350px">
                <LeftSideFooter />
            </div>
        </div>
    </div>
</template>
