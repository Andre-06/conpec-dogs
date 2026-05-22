import React from "react";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 flex-grow flex flex-col">
        <main className="flex-grow">
          {children}
        </main>
      </div>
  );
}
