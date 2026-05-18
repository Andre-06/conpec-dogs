"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { createPostAction } from "@/src/actions/post";
import { Alert } from "@/src/components/ui/alert";
import { useRouter } from "next/navigation";
import useAuth from "@/src/hooks/useAuth"

import { collection, doc, setDoc } from "@firebase/firestore";
import { db } from "@/src/lib/firebase";
import {Post} from "@/src/types";

export default function PostForm({setActiveTab}) {
    const [preview, setPreview] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const {user} = useAuth();

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        const file = e.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setPreview(url);
        }
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!user) {
            setError("Você precisa estar logado para criar um post.");
            return;
        }

        const formData = new FormData(e.currentTarget) as FormData;

        const nome = formData.get("nome");
        const peso = formData.get("peso");
        const idade = formData.get("idade");
        const image = formData.get("img");

        if (!nome || !peso || !idade || !image){
            setError("Preencha todos os campos");
            setLoading(false);
            return;
        }

        setError(null);
        setLoading(true);

        const uploadResponse = await createPostAction(formData);

        if (!uploadResponse.success) {
            setError(uploadResponse.data);
            setLoading(false);
            return;
        }

        try {

            const newsColRef = collection(db, "posts");
            const newDocRef = doc(newsColRef);

            await setDoc(newDocRef, {
                id: newDocRef.id,
                userId: user.uid,
                path: uploadResponse.data,
                visualizations: 0,
                name: nome,
                author: user.displayName,
                weight: peso,
                age: idade,
                comments: []
            } as Post);

            setActiveTab('posts');
            router.refresh();
        } catch (dbError: any) {
            console.error("Erro no Firestore:", dbError);
            setError("Falha ao salvar os dados no banco de dados.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {(error ? <Alert variant="destructive"> {error} </Alert> : "" )}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-8 mt-4">
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <Label htmlFor="nome">Nome</Label>
                        <Input id="nome" name="nome" type="text" className="bg-gray-100 border-none focus-visible:ring-[#fb1]" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="peso">Peso</Label>
                        <Input id="peso" name="peso" type="number" className="bg-gray-100 border-none focus-visible:ring-[#fb1]" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="idade">Idade</Label>
                        <Input id="idade" name="idade" type="number" className="bg-gray-100 border-none focus-visible:ring-[#fb1]" />
                    </div>
                    <div className="space-y-2 pt-2">
                        <Input
                            id="img"
                            name="img"
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="bg-gray-100 border-none cursor-pointer file:text-[#333]"
                        />
                    </div>
                    <Button disabled={loading} className={`bg-[#fb1] hover:bg-[#e5a900] text-[#764701] hover:text-[#764701] 
                            font-bold mt-4 w-auto px-8 ${loading ? "opacity-50" : "opacity-100"}`}>
                            {loading ? "Enviando..." : "Enviar"}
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
        </>
    );
}