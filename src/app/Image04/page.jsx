import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description04.jpg";
import { getTextFiles, audioFilesByNumber } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="04"
            textFiles={getTextFiles("04")}
            audioFiles={audioFilesByNumber["04"]}
        />
    );
}
