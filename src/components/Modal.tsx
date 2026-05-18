import Image from "next/image";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faEye, faTrashCan} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import useAuth from "@/src/hooks/useAuth";
import {Button} from "@/src/components/ui/button";
import {collection, deleteDoc, doc, updateDoc} from "@firebase/firestore";
import {db} from "@/src/lib/firebase";
import {useRouter} from "next/navigation";
import {Label} from "@/src/components/ui/label";
import {Input} from "@/src/components/ui/input";
import React, {useState} from "react";
import {Post} from "@/src/types";

export default function Modal({ setIsOpenModal, post }) {
    const router = useRouter();
    const {user} = useAuth();
    const [loading, setLoading] = useState(false);
    const [comments, setComments] = useState(post.comments);

    const handleOutsideClick = (e) => {
        if (e.target === e.currentTarget) setIsOpenModal(false);
    };

    const handleDeletePost = async () => {
        setIsOpenModal(false);
        try {
            const postRef = doc(db, "posts", post.id);
            await deleteDoc(postRef);
            router.refresh();
        } catch (error) {
            console.log("Erro ao deletar o post: " + error.message)
        }
    };

    const handleAddComment = async (e: React.SubmitEvent) => {
      e.preventDefault();
      const formData = new FormData(e.target);

      setLoading(true);

      try {
          const postRef = doc(db, "posts", post.id);
          const comment = {
              author: user?.displayName,
              text: formData.get("comment"),
          };

          const updatedPost = {
              ...post,
              comments: [...comments, comment],
          } as Post;

          console.log(updatedPost);

          await updateDoc(postRef, updatedPost);

          setComments([...comments, comment]);

      } catch (error) {
          console.log("Erro ao criar comentario: " + error);
      }

      setLoading(false);
    };

    return (
        <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={handleOutsideClick}
        >
            <div className="bg-white overflow-hidden w-210 grid grid-cols-1 md:grid-cols-[1.5fr_1fr]">

                <div className="relative aspect-square md:aspect-auto min-h-[300px] md:h-[500px]">
                    <Image
                        src={post.path}
                        alt={post.name || "Dog"}
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="flex flex-col justify-between ">
                    <div className="p-8 flex flex-col">
                        <div className="flex justify-between items-center text-[#666] mb-4">
                            { user && user.displayName === post.author ?
                                <Button variant="secondary" className="cursor-pointer" onClick={handleDeletePost}>
                                    <FontAwesomeIcon icon={faTrashCan}/>
                                    deletar
                                </Button>
                                :
                                <span className="hover:underline cursor-pointer">@{post.author || 'usuario'}</span>
                            }

                            <span className="flex items-center gap-1">
                                <span className="opacity-50">
                                    <FontAwesomeIcon icon={faEye} />
                                </span>
                                 {post.visualizations}
                            </span>
                        </div>

                        <h2 className="text-5xl font-serif font-bold text-[#333] mb-6 relative inline-block">
                            <span className="absolute left-[-12px] top-1/2 -translate-y-1/2 w-3 h-8 bg-[#fb1] rounded-sm"></span>
                            <Link href={"foto/" + (post.id || "0")}> {post.name || 'Nome'} </Link>
                        </h2>

                        <div className="flex gap-4 text-xl font-bold text-[#333]">
                            <span className="flex items-center gap-2 border-l-4 border-gray-200 pl-3">
                                {post.weight || '0'} kg
                            </span>
                            <span className="flex items-center gap-2 border-l-4 border-gray-200 pl-3">
                                {post.age || '0'} anos
                            </span>
                        </div>

                        <ul className="space-y-3 mt-4 overflow-y-auto max-h-50">
                            {comments?.map((comment, index) => (
                                <li key={index} className="text-[#333] break-words leading-relaxed">
                                    <b className="font-bold">{comment.author}:</b> {comment.text}
                                </li>
                            )) || (
                                <li className="text-[#333]">
                                    <b className="font-bold">cat:</b> Gostei do fundo ?
                                </li>
                            )}
                        </ul>
                    </div>
                    { user ?
                        <form className="flex p-2 mb-4 gap-1" onSubmit={handleAddComment}>
                            <Input id="comment" name="comment" type="text" placeholder="Comente..."
                                   className="bg-gray-100 rounded border-none focus-visible:ring-[#fb1]"/>

                            <Button disabled={loading} className={`bg-[#fb1] rounded hover:bg-[#e5a900] text-[#764701]
                                                                    hover:text-[#764701] 
                                 w-auto px-8 ${loading ? "opacity-50" : "opacity-100"}`}>
                                {loading ? "Enviando..." : "Enviar"}
                            </Button>
                        </form> :
                        <></>
                    }
                </div>
            </div>
        </div>
    );
}