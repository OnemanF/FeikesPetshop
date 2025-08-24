import { atom } from "jotai";
import type { PetDto } from "./api/api-types"

const savedPets = localStorage.getItem("pets");
export const petsAtom = atom<PetDto[]>(
    savedPets ? (JSON.parse(savedPets) as PetDto[]) : []
);
