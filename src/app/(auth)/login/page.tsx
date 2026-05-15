"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import React, {useState} from "react";
import useLogin from "@/src/hooks/useLogin";
import {useRouter} from "next/navigation";
import {Alert} from "@/components/ui/alert";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {login, error, loading} = useLogin();
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault()
        await login({email, password})

    }

    return (
        <div className="w-full space-y-8">
            {(error ? <Alert variant="destructive"> {error} </Alert> : "" )}
            <div>
                <h1 className="text-4xl font-bold font-serif text-[#333] mb-8 relative inline-block">
                    <span className="absolute left-[-16px] top-1/2 -translate-y-1/2 w-3 h-8 bg-[#fb1] rounded-sm"></span>
                    Login
                </h1>
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" className="bg-gray-100 border-none focus-visible:ring-[#fb1]"
                                onChange={(e) => setEmail(e.target.value)}/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Senha</Label>
                        <Input id="password" type="password" className="bg-gray-100 border-none focus-visible:ring-[#fb1]"
                               onChange={(e) => setPassword(e.target.value)}/>
                    </div>
                    <Button type="submit" className={`bg-[#fb1] hover:bg-[#e5a900] text-[#764701] hover:text-[#764701] 
                                                      font-bold mt-4 ${loading ? "opacity-50" : "opacity-100"}`}>
                        Entrar
                    </Button>
                </form>

                <div className="mt-4">
                    <Link href="/perdeu" className="text-gray-500 hover:text-gray-800 transition-colors text-sm inline-block mt-4">
                        Perdeu a Senha?
                    </Link>
                </div>
            </div>

            <div className="pt-8 mt-8">
                <h2 className="text-2xl font-bold font-serif text-[#333] mb-4">Cadastre-se</h2>
                <p className="text-gray-600 mb-4">Ainda não possui conta? Cadastre-se no site.</p>
                <Link href="/cadastro">
                    <Button className="bg-[#fb1] hover:bg-[#e5a900] text-[#764701] hover:text-[#764701] font-bold">
                        Cadastro
                    </Button>
                </Link>
            </div>
        </div>
    );
}