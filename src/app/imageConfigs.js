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
