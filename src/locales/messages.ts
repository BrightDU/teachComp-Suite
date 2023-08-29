// import DonateTranslations from "./../components/Donate/DonateTranslations"
import ProjectStepsTranslations from "@/views/pages/ProjectSteps/ProjectStepsTranslations";

const translations = {
    title: {
        english: "crystal TeachComp Suite"
        // pidgin: "Crystal Teachcomp",
        // igbo: "Crystal Teachcomp",
        // yoruba: "Crystal Teachcomp",
        // hausa: "Crystal Teachcomp",
        // french: "Crystal Teachcomp"
    },
    feedback: {
        english: "Feedback",
        pidgin: "watin you talk",
        igbo: "nzaghachi",
        yoruba: "esi",
        hausa: "martani",
        french: "retour d'information"
    }, 
    search: {
        english: "Search Project",
        pidgin: "Find Project",
        igbo: "Chọọ Project",
        yoruba: "Wa Project",
        hausa: "Bincike Project",
        french: "Rechercher un projet"
    }, 
    accessibility: {
        english: "Accessibility",
        pidgin: "Accessibility",
        igbo: "Nnweta",
        yoruba: "Wiwọle",
        hausa: "Dama",
        french: "accessibilité"
    },
    // ...DonateTranslations,
    ...ProjectStepsTranslations
}

export const localeMessages = (locale: string) => {
    const translation: any = {};
    for (const [key, value] of Object.entries(translations)) {
        const theKey: any = key;
        const theValue: any = value;
        translation[theKey] = theValue[locale];
    }
    return translation;
}