import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description18.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="18"
            textFiles={getTextFiles("18")}
        />
    );
}
