import { deleteDoc, doc, updateDoc } from "@firebase/firestore";
import { db } from "@/src/lib/firebase";
import React, { useState, useEffect } from "react";
import { Comment, Post } from "@/src/types";
import useAuth from "@/src/hooks/useAuth";

export default function usePost(initialPost: Post) {
    const { user } = useAuth();
    const [postState, setPostState] = useState<Post>(initialPost);
    const [loading, setIsLoadingAction] = useState<boolean>(false);

    useEffect(() => {
        setPostState(initialPost);
    }, [initialPost]);

    const handleDeletePost = async (onSuccessCallback?: () => void) => {
        if (!postState) return;

        setIsLoadingAction(true);
        try {
            const postRef = doc(db, "posts", postState.id);
            await deleteDoc(postRef);

            if (onSuccessCallback) onSuccessCallback();
        } catch (error: any) {
            console.error("Erro ao deletar o post: " + error.message);
        } finally {
            setIsLoadingAction(false);
        }
    };

    const handleAddComment = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!postState || !user) return;

        setIsLoadingAction(true);
        const formData = new FormData(e.currentTarget);
        const text = formData.get("comment") as string;

        if (!text || text.trim() === "") {
            setIsLoadingAction(false);
            return;
        }

        try {
            const postRef = doc(db, "posts", postState.id);
            const newComment: Comment = {
                author: user.displayName || "Usuário",
                text: text,
            };

            const updatedComments = [...(postState.comments || []), newComment];

            const updatedPost = {
                ...postState,
                comments: updatedComments,
            };


            await updateDoc(postRef, updatedPost);
            setPostState(updatedPost);

            (e.target as HTMLFormElement).reset();

        } catch (error: any) {
            console.error("Erro ao criar comentario: " + error.message);
        } finally {
            setIsLoadingAction(false);
        }
    };

    return  {
        postState,
        loading,
        handleDeletePost,
        handleAddComment,
    }
}