import { useEffect } from "react";
import { useAtom } from "jotai";
import type { PetDto } from "../api/api-types";
import { petsAtom } from "../state";
import { Api } from "../api/api";
import { Link } from "react-router-dom";

const PetList = () => {
    const [pets, setPets] = useAtom(petsAtom);
    const api = new Api();

    useEffect(() => {
        const fetchPets = async () => {
            try {
                const data = await api.getAllPets();
                setPets((prev: PetDto[]) => {
                    // Merge API pets with cached pets (avoid duplicates by ID)
                    const merged = [...data];
                    prev.forEach((p) => {
                        if (!merged.find((m) => m.id === p.id)) merged.push(p);
                    });
                    return merged;
                });
            } catch (err) {
                console.error(err);
            }
        };
        fetchPets();
    }, [setPets]);

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">All Pets</h1>
            <ul className="space-y-2">
                {pets.map((pet) => (
                    <li
                        key={pet.id}
                        className="border p-2 rounded hover:bg-gray-100 flex items-center space-x-4"
                    >
                        <img
                            src={pet.imgurl || "https://via.placeholder.com/100"}
                            alt={pet.name}
                            className="w-32 h-32 object-cover rounded"
                            onError={(e) =>
                                (e.currentTarget.src = "https://via.placeholder.com/100")
                            }
                        />
                        <Link to={`/pet/${pet.id}`} className="text-lg font-semibold">
                            {pet.name}
                        </Link>
                    </li>
                ))}
            </ul>
            <Link to="/create" className="btn btn-success mt-4">
                Create New Pet
            </Link>
        </div>
    );
};

export default PetList;
