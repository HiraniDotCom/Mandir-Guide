import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description06.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="06"
            textFiles={getTextFiles("06")}
        />
    );
}
