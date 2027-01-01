import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description24.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="24"
            textFiles={getTextFiles("24")}
        />
    );
}
