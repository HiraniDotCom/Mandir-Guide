import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description20.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="20"
            textFiles={getTextFiles("20")}
        />
    );
}
