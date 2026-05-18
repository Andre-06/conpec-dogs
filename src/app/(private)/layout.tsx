import ProtectedRoute from "@/src/components/ProtectedRoute";
import React from "react";

export default function PrivateLayout({
                                         children,
                                     }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 flex-grow flex flex-col">
            <section className="flex-grow">
                <ProtectedRoute>
                    {children}
                </ProtectedRoute>
            </section>
        </div>
    );
}