import LeelaPage from "../components/LeelaPage";
import description from "../assets/Leela01.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="01"
            textFiles={getTextFiles("01")}
        />
    );
}
