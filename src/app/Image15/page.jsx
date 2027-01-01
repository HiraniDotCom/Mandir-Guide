import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description15.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="15"
            textFiles={getTextFiles("15")}
        />
    );
}
