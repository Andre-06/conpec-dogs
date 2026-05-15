import Image from "next/image";
import CardPost from "@/src/components/CardPost";

export default function MyPosts ({setIsOpenModal, setModalPostOpened}) {
    const posts = [
        { id: 1, src: "https://picsum.photos/500/500?random=10", alt: "Foto do cão" },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {posts.map(post => (
                <CardPost
                    key={post.id}
                    post={post}
                    setIsOpenModal={setIsOpenModal}
                    setModalPostOpened={setModalPostOpened}
                    gridRule=""
                />
            ))}
        </div>
    );
}