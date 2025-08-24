import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Api } from "../api/api";
import type { PetDto } from "../api/api-types";
import { useAtom } from "jotai";
import { petsAtom } from "../state";

const PetDetail = () => {
    const { petId } = useParams();
    const [pet, setPet] = useState<PetDto | null>(null);
    const [, setPets] = useAtom(petsAtom);
    const api = new Api();
    const navigate = useNavigate();

    useEffect(() => {
        if (!petId) return;
        const fetchPet = async () => {
            try {
                const data = await api.getPetById(petId);
                setPet(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchPet();
    }, [petId]);

    const toggleSold = async () => {
        if (!pet) return;
        try {
            const updated = await api.updatePet({ ...pet, sold: !pet.sold });
            setPet(updated);
            setPets((p) => p.map((x) => (x.id === updated.id ? updated : x)));
        } catch (err) {
            console.error(err);
        }
    };

    const deletePet = async () => {
        if (!pet) return;
        try {
            await api.deletePet(pet.id!);
            setPets((p) => p.filter((x) => x.id !== pet.id));
            navigate("/");
        } catch (err) {
            console.error(err);
        }
    };

    if (!pet) return <div>Loading...</div>;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">{pet.name}</h1>

            <img
                src={pet.imgurl || "https://via.placeholder.com/300"}
                alt={pet.name}
                className="w-64 h-64 object-cover rounded mb-4"
                onError={(e) =>
                    (e.currentTarget.src = "https://via.placeholder.com/300")
                }
            />

            <p>Breed: {pet.breed}</p>
            <p>Status: {pet.sold ? "Sold" : "Available"}</p>

            <button className="btn btn-primary mt-4 mr-2" onClick={toggleSold}>
                Toggle Sold
            </button>
            <button className="btn btn-error mt-4" onClick={deletePet}>
                Delete Pet
            </button>
        </div>
    );
};

export default PetDetail;
