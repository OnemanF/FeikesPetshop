import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PetList from "./pages/PetList";
import PetDetail from "./pages/PetDetail";
import CreatePet from "./pages/CreatePet.tsx";
import { petsAtom } from "./state";
import { useAtom } from "jotai";
import { useEffect } from "react";

function App() {

    const [pets] = useAtom(petsAtom);

    useEffect(() => {
        localStorage.setItem("pets", JSON.stringify(pets));
    }, [pets]);

    return (
        <Router>
            <Routes>
                <Route path="/" element={<PetList />} />
                <Route path="/pet/:petId" element={<PetDetail />} />
                <Route path="/create" element={<CreatePet />} />
            </Routes>
        </Router>
    );
}

export default App;
