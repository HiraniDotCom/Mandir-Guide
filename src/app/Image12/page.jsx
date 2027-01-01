import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description12.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="12"
            textFiles={getTextFiles("12")}
        />
    );
}
