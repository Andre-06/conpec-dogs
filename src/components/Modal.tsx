import Image from "next/image";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faEye, faTrashCan} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import useAuth from "@/src/hooks/useAuth";
import {Button} from "@/src/components/ui/button";
import {useRouter} from "next/navigation";
import {Input} from "@/src/components/ui/input";
import usePost from "@/src/hooks/usePost";

export default function Modal({ setIsOpenModal, post}) {
    useRouter();
    const {user} = useAuth();
    const { postState, loading, handleAddComment, handleDeletePost } = usePost(post);

    const handleOutsideClick = (e) => {
        if (e.target === e.currentTarget) setIsOpenModal(false);
    };

    const onDeleteSuccess = () => {
        setIsOpenModal(false);
        window.location.reload();
    };

    return (
        <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={handleOutsideClick}
        >
            <div className="bg-white overflow-hidden w-210 grid grid-cols-1 md:grid-cols-[1.5fr_1fr]">

                <div className="relative aspect-square md:aspect-auto min-h-[300px] md:h-[500px]">
                    <Image
                        src={postState.path}
                        alt={postState.name || "Dog"}
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="flex flex-col justify-between ">
                    <div className="p-8 flex flex-col">
                        <div className="flex justify-between items-center text-[#666] mb-4">
                            { user && user.displayName === postState.author ?
                                <Button variant="secondary" className="cursor-pointer" onClick={() => handleDeletePost(onDeleteSuccess)}>
                                    <FontAwesomeIcon icon={faTrashCan}/>
                                    deletar
                                </Button>
                                :
                                <span className="hover:underline cursor-pointer">
                                    <Link href={"/profile/" + (postState.author || "0")}> @{postState.author || 'usuario'} </Link>
                                </span>
                            }

                            <span className="flex items-center gap-1">
                                <span className="opacity-50">
                                    <FontAwesomeIcon icon={faEye} />
                                </span>
                                 {postState.visualizations + 1}
                            </span>
                        </div>

                        <h2 className="text-5xl font-serif font-bold text-[#333] mb-6 relative inline-block">
                            <span className="absolute left-[-12px] top-1/2 -translate-y-1/2 w-3 h-8 bg-[#fb1] rounded-sm"></span>
                            <Link href={"/post/" + (postState.id || "0")}> {postState.name || 'Nome'} </Link>
                        </h2>

                        <div className="flex gap-4 text-xl font-bold text-[#333]">
                            <span className="flex items-center gap-2 border-l-4 border-gray-200 pl-3">
                                {postState.weight || '0'} kg
                            </span>
                            <span className="flex items-center gap-2 border-l-4 border-gray-200 pl-3">
                                {postState.age || '0'} anos
                            </span>
                        </div>

                        <ul className="space-y-3 mt-4 overflow-y-auto max-h-50">
                            {postState.comments?.map((comment, index) => (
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