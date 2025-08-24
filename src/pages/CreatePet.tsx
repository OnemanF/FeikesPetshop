import { useState } from "react";
import { Api } from "../api/api";
import { useAtom } from "jotai";
import { petsAtom } from "../state";
import { useNavigate } from "react-router-dom";
import type { CreatePetDto } from "../api/api-types";

const CreatePet = () => {
    const [name, setName] = useState("");
    const [breed, setBreed] = useState("");
    const [imgurl, setImgurl] = useState("");
    const [, setPets] = useAtom(petsAtom);
    const api = new Api();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data: CreatePetDto = { name, breed, imgurl };
        try {
            const newPet = await api.createPet(data);
            setPets((p) => [...p, newPet]);
            navigate(`/pet/${newPet.id}`);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-4 space-y-2">
            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input input-bordered w-full"
                required
            />
            <input
                type="text"
                placeholder="Breed"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                className="input input-bordered w-full"
                required
            />
            <input
                type="text"
                placeholder="Image URL"
                value={imgurl}
                onChange={(e) => setImgurl(e.target.value)}
                className="input input-bordered w-full"
            />

            {imgurl && (
                <img
                    src={imgurl}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded mt-2"
                    onError={(e) =>
                        (e.currentTarget.src = "https://via.placeholder.com/150")
                    }
                />
            )}

            <button type="submit" className="btn btn-primary w-full">
                Create Pet
            </button>
        </form>
    );
};

export default CreatePet;
