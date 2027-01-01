import LeelaPage from "../components/LeelaPage";
import description from "../assets/Leela07.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return (
        <LeelaPage
            description={description}
            number="07"
            textFiles={getTextFiles("07")}
        />
    );
}
