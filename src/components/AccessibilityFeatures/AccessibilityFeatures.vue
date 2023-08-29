<script lang="ts" setup>
import { NButton, NModal, NCard, NIcon, NSelect } from "naive-ui";
// import RenderIcon from "./../../Icon/Icon.vue";
import { Sun, Moon } from "@vicons/carbon";
import { Accessibility } from "@vicons/carbon";
import { useI18n } from "vue-i18n";
import { ref } from "vue";
import { computed, watch } from "vue";
import { useStore } from "vuex";
import { local_Storage_Theme_Key } from "@/service/ThemeChangeService";
import session from "@/service/session/session";
import ZoomScaleOption from "../../components/footer/ZoomScale/ZoomScale.vue";
// import session from "@/service/session/session";


const availableLocales = computed(() => {
    return useI18n().availableLocales.map((locale) => {
        return {
            label: locale.toUpperCase(),
            value: locale,
        };
    });
});

watch(useI18n().locale, (newLocale, oldLocale) => {
    if (newLocale !== oldLocale) {
        session.set("locale", newLocale);
    }
});

const showModal = ref(false);

function closeModal() {
    showModal.value = false;
}

const store = useStore();
const changeTheme = () => {
    store.state.dark = !store.state.dark;
    session.set(local_Storage_Theme_Key, store.state.dark ? "dark" : "light");
};

const dark = computed(() => store.state.dark);

</script>
<template>
    <NButton style="background-color: #05E6C9; color: #024038;" size="medium" icon round tertiary @click="showModal = !showModal">
        <template #icon>
           <NIcon>
                <Accessibility size="15" name="accessibility"/>
           </NIcon>
           <!-- <RenderIcon size="15" name="accessible" /> -->
        </template>
        {{ $t("accessibility") }}
    </NButton>
    <NModal :show="showModal">
        <NCard title="Accessibility" class="max-w-300px" style="border-radius: 15px;" size="small">
            <template #header-extra>
                <NButton size="tiny" icon round tertiary @click="closeModal()"> Close </NButton>
            </template>
            <div class="text-size-12px mr-10px h-[100%]">
                <div class="cursor-pointer h-[100%] px-10px flex justify-center items-center text-size-18px" @click="changeTheme()">
                    <div class="text-size-[12px] mr-7px text-align-left">Theme:</div>
                    <NButton size="medium" round secondary>
                        <template #icon>
                            <NIcon v-show="dark">
                                <Sun />
                            </NIcon>
                            <NIcon v-show="!dark">
                                <Moon />
                            </NIcon>
                        </template>
                        {{ dark ? "Dark Theme" : "light Theme" }}
                    </NButton>
                </div>
                <div class="select-none w-350px flex pt-20px">
                    <ZoomScaleOption />
                </div>
                <div class="flex justify-center items-center mt-15px" style="">
                    <NSelect v-model:value="$i18n.locale" :options="availableLocales" />
                </div>
            </div>  
        </NCard>
    </NModal>
</template>
