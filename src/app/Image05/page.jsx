import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description05.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="05"
            textFiles={getTextFiles("05")}
        />
    );
}
