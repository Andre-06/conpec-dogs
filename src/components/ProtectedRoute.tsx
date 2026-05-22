"use client";

import useAuth from "@/src/hooks/useAuth";
import {useRouter} from "next/navigation";
import React, {useEffect} from "react";

export default function ProtectedRoute({children}: {children: React.ReactNode}) {
    const {user, loading} = useAuth();
    const router = useRouter();

    useEffect(() => {
        if(!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    if (loading) {
        return "Carregando...";
    }

    return user ? <>{children}</> : null;

}