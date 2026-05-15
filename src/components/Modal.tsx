import Image from "next/image";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faEye} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

export default function Modal({ setIsOpenModal, post }) {
    const handleOutsideClick = (e) => {
        if (e.target === e.currentTarget) setIsOpenModal(false);
    };

    return (
        <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={handleOutsideClick}
        >
            <div className="bg-white rounded-lg overflow-hidden w-180 grid grid-cols-1 md:grid-cols-[1.5fr_1fr]">

                <div className="relative aspect-square md:aspect-auto min-h-[300px] md:h-[500px]">
                    <Image
                        src={post.path}
                        alt={post.name || "Dog"}
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="p-8 flex flex-col">
                    <div className="flex justify-between items-center text-[#666] mb-4">
                        <span className="hover:underline cursor-pointer">@{post.author || 'usuario'}</span>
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

                    <ul className="space-y-3 mt-4">
                        {post.comments?.map((comment, index) => (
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
            </div>
        </div>
    );
}