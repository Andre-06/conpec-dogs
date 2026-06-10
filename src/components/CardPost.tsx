import Image from "next/image";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faEye} from "@fortawesome/free-solid-svg-icons";
import {Post} from "@/src/types";
import {collection, doc, increment, setDoc, updateDoc, serverTimestamp} from "@firebase/firestore";
import {db} from "@/src/lib/firebase";
import {useState} from "react";
import useAuth from "@/src/hooks/useAuth";

interface CardPostProps {
    gridRule: string;
    post: Post;
    setIsOpenModal: (isOpen: boolean) => void;
    setModalPostOpened: (post: Post) => void;
}

export default function CardPost({gridRule, post, setIsOpenModal, setModalPostOpened}: CardPostProps ) {
    const { user} = useAuth();
    const [visualizations, setVisualizations] = useState<number>(post.visualizations);

    const handleOpenModal = async () => {
        const newVisualizations = visualizations + 1;
        setVisualizations(newVisualizations);

        const updatedPost = {
            ...post,
            visualizations: visualizations,
        };

        setModalPostOpened(updatedPost);
        setIsOpenModal(true);

        try {
            const postRef = doc(db, "posts", post.id);
            await updateDoc(postRef, {
                visualizations: increment(1)
            })
        } catch (error: Error) {
            console.log("Erro ao incrementar vizualização: " + error.message);
        }

        try {
            const newsColRef = collection(db, "views");
            const newDocRef = doc(newsColRef);

            await setDoc(newDocRef, {
                id: newDocRef.id,
                viewedAt: serverTimestamp(),
                postId: post.id,
                postAuthor: post.author,
                postName: post.name,
            })

        } catch (error: Error) {
            console.log("Erro ao criar vizualização: " + error.message);
        }
    };

    return (
        <div className={`${gridRule} relative rounded-md cursor-pointer aspect-square`} onClick={handleOpenModal}>
            <Image
                src={post.path}
                alt={post.path}
                fill
                className="object-cover"
            />

            <div className="absolute inset-0 w-full h-full bg-black/60 flex
            justify-center items-center opacity-0 hover:opacity-100 transition-opacity duration-150">
                <span>
                    <FontAwesomeIcon icon={faEye} className="text-white" />
                </span>
                <span className="font-bold text-white">{visualizations}</span>
            </div>
        </div>
    )
}