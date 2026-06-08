"use client";

import React, {useEffect, useState} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTableCells, faChartSimple, faPlus, faSignOut } from "@fortawesome/free-solid-svg-icons";
import MyPosts from "@/src/components/MyPosts";
import PostsStatistics from "@/src/components/PostsStatistics";
import PostForm from "@/src/components/PostForm";
import Modal from "@/src/components/Modal";
import useLogout from "@/src/hooks/useLogout";
import {Alert} from "@/src/components/ui/alert";
import {useParams} from "next/navigation";
import FeedClient from "@/src/components/FeedClient";
import {collection, doc, getDoc, onSnapshot, query, where} from "@firebase/firestore";
import {db} from "@/src/lib/firebase";
import {Post} from "@/src/types";

export default function Profile() {
    const {username} = useParams();
    const [isOpenModal, setIsOpenModal] = useState(false);
    const [modalPostOpened, setModalPostOpened] = useState();

    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {

        setLoading(true);
        const docsRef = collection(db, "posts");
        const q = query(docsRef, where("author", "==", username));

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

    }, []);

    return (
        <div className="w-full max-w-4xl mx-auto py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <h1 className="text-4xl font-bold font-serif text-[#333] relative inline-block">
                    <span className="absolute left-[-16px] top-1/2 -translate-y-1 w-3 h-8 bg-[#fb1] rounded-sm"></span>
                    {username}
                </h1>
            </div>

            <FeedClient posts={posts} />

            { isOpenModal && <Modal setIsOpenModal={setIsOpenModal} post={modalPostOpened} /> }
        </div>
    );
}