'use client';

import Image from "next/image";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faEye, faTrashCan} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import useAuth from "@/src/hooks/useAuth";
import {Button} from "@/src/components/ui/button";
import {doc, getDoc} from "@firebase/firestore";
import {db} from "@/src/lib/firebase";
import {Input} from "@/src/components/ui/input";
import React, {useEffect, useState} from "react";
import {Post} from "@/src/types";
import {useParams, useRouter} from "next/navigation";
import usePost from "@/src/hooks/usePost";

export default function PostPage(){
    const {id} = useParams();
    const router = useRouter();
    const {user} = useAuth();

    const [fetchedPost, setFetchedPost] = useState<Post>(null);
    const [loadingData, setLoadingData] = useState(true);

    const { postState, isLoadingAction, handleAddComment, handleDeletePost } = usePost(fetchedPost);

    useEffect( () => {
        const fetchPost = async () => {
            try {
                if (typeof id !== "string") return;

                const docsRef = doc(db, "posts", id);
                const docSnap = await getDoc(docsRef);

                if (docSnap.exists()) {
                    setFetchedPost(docSnap.data() as Post);
                }
            } catch (error: any) {
                console.log("Erro ao buscar post: ", error.message);
            } finally {
                setLoadingData(false);
            }
        };

        fetchPost();
    }, [id]);

    const onDeleteSuccess = () => {
        router.push('/feed'); // Redireciona o usuário após deletar na página exclusiva
    };

    if (loadingData) return <div className="text-center py-20">Carregando cãozinho...</div>;
    if (!postState) return <div className="text-center py-20">Post não encontrado.</div>;

    return (
        <div className="bg-white overflow-hidden w-full max-w-4xl mx-auto mt-8 flex flex-col items-center">
            <div className="relative aspect-square min-w-full">
                <Image
                    src={postState.path}
                    alt={postState.name || "Dog"}
                    fill
                    className="object-cover rounded-lg"
                />
            </div>

            <div className="flex flex-col justify-between w-full">
                <div className="p-8 flex flex-col overflow-hidden">
                    <div className="flex justify-between items-center text-[#666] mb-4">
                        { user && user.displayName === postState.author ?
                            <Button variant="secondary" className="cursor-pointer" onClick={() => handleDeletePost(onDeleteSuccess)}>
                                <FontAwesomeIcon icon={faTrashCan} className="mr-2"/>
                                deletar
                            </Button>
                            :
                            <span className="hover:underline cursor-pointer">@{postState.author || 'usuario'}</span>
                        }

                        <span className="flex items-center gap-1">
                            <span className="opacity-50">
                                <FontAwesomeIcon icon={faEye} />
                            </span>
                            {postState.visualizations}
                        </span>
                    </div>

                    <h2 className="text-5xl font-serif font-bold text-[#333] mb-6 relative inline-block">
                        <span className="absolute left-[-12px] top-1/2 -translate-y-1/2 w-3 h-8 bg-[#fb1] rounded-sm"></span>
                        <Link href={`/post/${postState.id}`}> {postState.name || 'Nome'} </Link>
                    </h2>

                    <div className="flex gap-4 text-xl font-bold text-[#333]">
                        <span className="flex items-center gap-2 border-l-4 border-gray-200 pl-3">
                            {postState.weight || '0'} kg
                        </span>
                        <span className="flex items-center gap-2 border-l-4 border-gray-200 pl-3">
                            {postState.age || '0'} anos
                        </span>
                    </div>

                    <ul className="space-y-3 mt-4 overflow-y-auto pr-2">
                        {postState.comments && postState.comments.length > 0 ? (
                            postState.comments.map((comment, index) => (
                                <li key={index} className="text-[#333] break-words leading-relaxed">
                                    <b className="font-bold">{comment.author}:</b> {comment.text}
                                </li>
                            ))
                        ) : (
                            <li className="text-gray-400 italic text-sm">Nenhum comentário ainda.</li>
                        )}
                    </ul>
                </div>

                { user && (
                    <form className="flex p-4 gap-2 border-t border-gray-100" onSubmit={handleAddComment}>
                        <Input id="comment" name="comment" type="text" placeholder="Comente..."
                               className="bg-gray-100 rounded border-none focus-visible:ring-[#fb1] w-full"/>

                        <Button disabled={isLoadingAction} className={`bg-[#fb1] rounded hover:bg-[#e5a900] text-[#764701]
                                                            hover:text-[#764701] px-6 ${isLoadingAction ? "opacity-50" : "opacity-100"}`}>
                            {isLoadingAction ? "..." : "Enviar"}
                        </Button>
                    </form>
                )}
            </div>
        </div>
    );
}