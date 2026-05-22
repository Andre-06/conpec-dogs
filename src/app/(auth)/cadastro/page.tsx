"use client";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import React, {useState} from "react";
import useLogon from "@/src/hooks/useLogon";
import { Alert } from "@/src/components/ui/alert"

export default function Logon() {
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const {logon, error, loading} = useLogon();

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();

        await logon({username, email, password})

    };

    return (
        <div className="w-full space-y-8">
            {(error ? <Alert variant="destructive"> {error} </Alert> : "" )}
            <div>
                <h1 className="text-4xl font-bold font-serif text-[#333] mb-8 relative inline-block">
                    <span className="absolute left-[-16px] top-1/2 -translate-y-1/2 w-3 h-8 bg-[#fb1] rounded-sm"></span>
                    Cadastre-se
                </h1>
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <Label htmlFor="username">Usuário</Label>
                        <Input id="username" type="text" className="bg-gray-100 border-none focus-visible:ring-[#fb1]"
                                onChange={(e) => {setUsername(e.target.value)}}/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" className="bg-gray-100 border-none focus-visible:ring-[#fb1]"
                               onChange={(e) => {setEmail(e.target.value)}}/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Senha</Label>
                        <Input id="password" type="password" className="bg-gray-100 border-none focus-visible:ring-[#fb1]"
                               onChange={(e) => {setPassword(e.target.value)}}/>
                    </div>
                    <Button type="submit" className={`bg-[#fb1] hover:bg-[#e5a900] text-[#764701] hover:text-[#764701] 
                                                        font-bold mt-4 w-full md:w-auto ${loading ? "opacity-50": "opacity-100"} `}>
                        Cadastrar
                    </Button>
                </form>
            </div>
        </div>
    );
}