import Image from "next/image";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faEye} from "@fortawesome/free-solid-svg-icons";
import {Post} from "@/src/types";

interface CardPostProps {
    gridRule: string;
    post: Post;
    setIsOpenModal: (isOpen: boolean) => void;
    setModalPostOpened: (post: Post) => void;
}

export default function CardPost({gridRule, post, setIsOpenModal, setModalPostOpened}: CardPostProps ) {

    const handleOpenModal = () => {
        setModalPostOpened(post)
        setIsOpenModal(true)
    }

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
                <span className="font-bold text-white">{post.visualizations}</span>
            </div>
        </div>
    )
}