/* eslint-disable */
// @ts-nocheck
import type { PetDto, CreatePetDto, UpdatePetDto } from "./api-types";

export class Api {
    private baseUrl = "https://api-divine-grass-2111.fly.dev";

    async getAllPets(): Promise<PetDto[]> {
        const res = await fetch(`${this.baseUrl}/GetPets`);
        if (!res.ok) throw new Error("Failed to fetch pets");
        return res.json();
    }

    async getPetById(id: string): Promise<PetDto> {
        const res = await fetch(`${this.baseUrl}/GetPetById?id=${encodeURIComponent(id)}`);
        if (!res.ok) throw new Error("Failed to fetch pet");
        return res.json();
    }

    async createPet(data: CreatePetDto): Promise<PetDto> {
        const res = await fetch(`${this.baseUrl}/CreatePet`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Failed to create pet");
        return res.json();
    }

    async updatePet(data: UpdatePetDto): Promise<PetDto> {
        const res = await fetch(`${this.baseUrl}/UpdatePet`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Failed to update pet");
        return res.json();
    }

    async deletePet(id: string): Promise<void> {
        const res = await fetch(`${this.baseUrl}/DeletePet?id=${encodeURIComponent(id)}`, {
            method: "DELETE",
        });
        if (!res.ok) throw new Error("Failed to delete pet");
    }
}
