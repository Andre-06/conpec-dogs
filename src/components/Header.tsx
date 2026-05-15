"use client"

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faPaw } from '@fortawesome/free-solid-svg-icons';
import Link from "next/link";
import useAuth from "@/src/hooks/useAuth";

export default function Header () {

    const {user, loading} = useAuth()

    return (
        <div className="border-b border-gray-200">
            <nav className=" h-15  px-2 flex items-center justify-between mx-auto w-full max-w-4xl ">
                <Link href="/feed" className="cursor-pointer">
                    <FontAwesomeIcon icon={faPaw}
                                     className="h-5 w-5" />
                </Link>
                <Link href={user ? "/profile" : "/login"} className="flex gap-3 cursor-pointer">
                    {user ? user.displayName : "Login / Cadastrar"}
                    <FontAwesomeIcon icon={faUser}
                                     className="h-5 w-5" />
                </Link>
            </nav>
        </div>
    )
}