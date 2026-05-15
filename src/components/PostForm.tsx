"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PostForm() {
    const [preview, setPreview] = useState<string | null>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault()
        const file = e.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setPreview(url);
        }
    };

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-8">
            <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-2">
                    <Label htmlFor="nome">Nome</Label>
                    <Input id="nome" type="text" className="bg-gray-100 border-none focus-visible:ring-[#fb1]" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="peso">Peso</Label>
                    <Input id="peso" type="number" className="bg-gray-100 border-none focus-visible:ring-[#fb1]" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="idade">Idade</Label>
                    <Input id="idade" type="number" className="bg-gray-100 border-none focus-visible:ring-[#fb1]" />
                </div>
                <div className="space-y-2 pt-2">
                    <Input
                        id="img"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="bg-gray-100 border-none cursor-pointer file:text-[#333]"
                    />
                </div>
                <Button className="bg-[#fb1] hover:bg-[#e5a900] text-[#764701] hover:text-[#764701] font-bold mt-4 w-auto px-8">
                    Enviar
                </Button>
            </form>

            <div>
                {preview ? (
                    <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 shadow-sm">
                        <Image src={preview} alt="Pré-visualização" fill className="object-cover" />
                    </div>
                ) : (
                    <div className="aspect-square rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400">
                        Nenhuma imagem selecionada
                    </div>
                )}
            </div>
        </div>
    );
}