<script lang="ts" setup>
import { ipcRenderer } from "electron";
// import MyFeedBacks from "./MyFeedBacks.vue";
import { NButton, NModal, NCard, FormInst } from "naive-ui";
import RenderIcon from "./../../Icon/Icon.vue";
import { ref } from "vue";
import { addFeedback } from "./../../../service/backend/feedback";
import session from "@/service/session/session";
import { useRouter } from "vue-router";
import { useStore } from "vuex";

const showModal = ref(false);
const feedbackFormRef = ref<FormInst | null>(null);
const isLoading = ref(false);
const router = useRouter();
const store = useStore();


const clickLink = (link: string, newWindow = false, title = "Teachcomp") => {
    let params: any = { link };
    params.title = title;
    if (newWindow) params["windowed"] = true;
    ipcRenderer.send("clickExternalLink", params);
};

const form = ref<any>({
    title: null,
    category: null,
    description: null,
});

const formRule = {
    title: {
        required: true,
        message: "Please enter a title",
        trigger: "blur",
    },
    description: {
        required: true,
        message: "Please enter a description",
        trigger: "blur",
    },
    category: {
        required: true,
        message: "Please enter a category",
        trigger: ["blur", "change"],
    },
};

function submitFeedBack() {
    feedbackFormRef.value?.validate((errors) => {
        if (!errors) {
            isLoading.value = true;
            addFeedback(form.value).then((res) => {
                console.log(res);
                isLoading.value = false;
            });
        }
    });
}

function isLoggedIn() {
    return session.get("user");
}

function closeModal() {
    showModal.value = false;
    form.value.title = null;
    form.value.category = null;
    form.value.description = null;
}

async function selectRoute(path: string) {
    store.state.showUnRoutePage = "false";
    localStorage.setItem("pathSelected", path);
    localStorage.setItem("UnRoutePageSelected", "false");
    closeModal();
    await router.push(path);
}
</script>
<template>
    <NButton size="tiny" icon round tertiary @click="showModal = !showModal">
        <template #icon>
            <RenderIcon size="15" name="feedback" />
        </template>
        {{ $t("feedback") }}
    </NButton>
    <NModal :show="showModal">
        <NCard title="Feedback" class="max-w-300px round-lg"  style="border-radius: 15px;" size="medium">
            <template #header-extra>
                <NButton size="medium" icon round tertiary @click="closeModal()"> Close </NButton>
                
            </template>
            <p>Thank you for downloading Teachcomp! We would like to hear your feedback. Kindly drop a line at:</p>
           
            <p><b>support@crystaledtech.com</b></p>
            <p>or call:</p>
            <p><b>+2347015994605</b></p>
            <br>
            <p>Warm regards,</p>
            <br>
            <h3>Bright Daniel Uto</h3>

            <em>Founder at Teachcomp</em>
          
            <div>
                <br>
                
                <NButton size="tiny" icon round tertiary @click="clickLink(`https://teachcomp.crystaledtech.com/pricing`, true, 'Teachcomp|Pricing')"> Get a license key to enjoy full access.</NButton>
            </div>
        </NCard>
    </NModal>
</template>
