import LeelaPage from "../components/LeelaPage";
import description from "../assets/Leela02.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="02"
            textFiles={getTextFiles("02")}
        />
    );
}
