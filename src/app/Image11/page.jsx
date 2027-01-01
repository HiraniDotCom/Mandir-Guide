import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description11.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="11"
            textFiles={getTextFiles("11")}
        />
    );
}
