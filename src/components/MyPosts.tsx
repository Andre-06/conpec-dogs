"use client";

import CardPost from "@/src/components/CardPost";
import {useEffect, useState} from "react";
import {collection, getDocs, onSnapshot, query, where} from "@firebase/firestore";
import {db} from "@/src/lib/firebase";
import {Post} from "@/src/types";
import useAuth from "@/src/hooks/useAuth";

export default function MyPosts ({setIsOpenModal, setModalPostOpened}) {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const { user } = useAuth();

    useEffect(() => {

        if (!user) {
            return;
        }
        setLoading(true);
        const docsRef = collection(db, "posts");
        const q = query(docsRef, where("userId", "==", user.uid));

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const postsList: Post[] = querySnapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: doc.id,
                    userId: data.userId,
                    path: data.path || "",
                    visualizations: data.visualizations || 0,
                    name: data.name,
                    weight: data.weight,
                    age: data.age,
                    author: data.author,
                    comments: data.comments || []
                } as Post
            });

            setPosts(postsList);
            setLoading(false);
        }, (error) => {
            console.error("Erro ao escutar posts em tempo real:", error);
            setLoading(false);
        });

        return () => unsubscribe();

    }, [user]);

    if (loading) return <p>Carregando seus posts...</p>;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            {posts.length === 0 ? (
                <p className="text-gray-400">Você ainda não postou nenhum cachorrinho.</p>
            ) : ( posts.map(post => (
                <CardPost
                    key={post.id}
                    post={post}
                    setIsOpenModal={setIsOpenModal}
                    setModalPostOpened={setModalPostOpened}
                    gridRule=""
                />
            )))}
        </div>
    );
}