export function getTextFiles(number) {
    const folder = `/assets/Image${number}`;
    return {
        English: `${folder}/Leela${number}.docx`,
        Gujarati: `${folder}/Read-Gujarati-${number}.docx`,
        Hindi: `${folder}/Read-Hindi-${number}.docx`,
    };
}

export function getAudioFiles(number) {
    const folder = `/assets/Image${number}`;
    const englishFile = `Audio_English${number}.mp3`;

    return {
        English: `${folder}/${englishFile}`,
        Gujarati: `${folder}/Audio_Gujarati${number}.mp3`,
        Hindi: `${folder}/Audio_Hindi${number}.mp3`,
    };
}

export const audioFilesByNumber = {
    "02": {
        English: "/assets/Image02/Audio_English02.mp3",
        Gujarati: "/assets/Image02/Audio_Gujarati02.mp3",
        Hindi: "/assets/Image02/Audio_Hindi02.mp3",
    },
    "03": {
        English: "/assets/Image03/Audio_English03.mp3",
        Gujarati: "/assets/Image03/Audio_Gujarati03.mp3",
        Hindi: "/assets/Image03/Audio_Hindi03.mp3",
    },
    "04": {
        English: "/assets/Image04/Audio_English04.mp3",
        Gujarati: "/assets/Image04/Audio_Gujarati04.mp3",
        Hindi: "/assets/Image04/Audio_Hindi04.mp3",
    },
    "05": {
        English: "/assets/Image05/Audio_English05.mp3",
        Gujarati: "/assets/Image05/Audio_Gujarati05.mp3",
        Hindi: "/assets/Image05/Audio_Hindi05.mp3",
    },
    "06": {
        English: "/assets/Image06/Audio_English06.mp3",
        Gujarati: "/assets/Image06/Audio_Gujarati06.mp3",
        Hindi: "/assets/Image06/Audio_Hindi06.mp3",
    },
    "07": {
        English: "/assets/Image07/Audio_English07.mp3",
        Gujarati: "/assets/Image07/Audio_Gujarati07.mp3",
        Hindi: "/assets/Image07/Audio_Hindi07.mp3",
    },
};
