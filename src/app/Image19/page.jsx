import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description19.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return <LeelaPage description={description} number="19" textFiles={getTextFiles("19")} />;
}
