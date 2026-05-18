import React from "react";
import Image from "next/image";
import DogLogin from "@/public/dog-login.png";

export default function AuthLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="w-full flex-grow flex flex-col min-h-[calc(100vh-5rem)]">
            <section className="grid grid-cols-1 md:grid-cols-2 min-h-[calc(100vh-5rem)]">
                <div className="relative hidden md:block">
                    <Image
                        src={DogLogin}
                        alt={"Cão com gorro amarelo"}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                <div className="flex items-center justify-center p-8 w-full max-w-md mx-auto">
                    {children}
                </div>
            </section>
        </div>
    );
}