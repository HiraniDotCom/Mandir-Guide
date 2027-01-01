import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description22.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="22"
            textFiles={getTextFiles("22")}
        />
    );
}
