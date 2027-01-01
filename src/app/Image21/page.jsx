import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description21.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="21"
            textFiles={getTextFiles("21")}
        />
    );
}
