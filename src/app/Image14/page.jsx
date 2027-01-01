import LeelaPage from "../components/LeelaPage";
import description from "../assets/Description14.jpg";
import { getTextFiles } from "../imageConfigs";

export default function Page() {
    return <LeelaPage description={description} number="14" textFiles={getTextFiles("14")} />;
}
