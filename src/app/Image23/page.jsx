import LeelaPage from "../components/LeelaPage";
import description from "../assets/Leela23.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="23"
            textFiles={getTextFiles("23")}
        />
    );
}
