import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description03.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="03"
            textFiles={getTextFiles("03")}
        />
    );
}
