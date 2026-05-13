"use client"

import {useEffect, useState} from "react";
import CardImage from "@/src/components/CardImage";
import Modal from "@/src/components/Modal";


const POSTS_PER_BATCH = 6;

function gridRuleIndex(index: number) {
    if (index === 0) return 'col-span-1 row-span-1'
    if ((index - 1) % 6 === 0) return 'col-span-2 row-span-2'

    return 'col-span-1 row-span-1'
}
export default function Feed() {
    const [posts, setPosts] = useState([])
    const [isOpenModal, setIsOpenModal] = useState(false)
    const [modalPostOpened, setModalPostOpened] = useState()
    const [visiblePostsCount, setVisiblePostsCount] = useState(POSTS_PER_BATCH);

    useEffect(() => {
        const handleScroll = () => {
            const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 300;
            if (isAtBottom && visiblePostsCount < posts.length) {
                const newVisibleCount = Math.min(posts.length, visiblePostsCount + POSTS_PER_BATCH)
                setVisiblePostsCount(newVisibleCount)
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll);
    }, [visiblePostsCount, posts.length]);

    useEffect(() => {
        // TODO fetch posts com firebase
        const fakePosts = Array.from({ length: 18 }, (_, i) => ({
            id: i,
            path: `https://picsum.photos/500/500?random=${i}`,
            visualizations: Math.floor(Math.random() * 10000),
        }));

        setPosts(fakePosts);
    }, []);

    return (
        <div className="grid grid-cols-3 grid-flow-dense gap-4 p-4">
            {posts.slice(0, visiblePostsCount).map((post, index) => (
                <CardImage
                    key={post.id}
                    gridRule={gridRuleIndex(index)}
                    post = {post}
                    setIsOpenModal={setIsOpenModal}
                    setModalPostOpened = {setModalPostOpened}
                />
            ))}

            {visiblePostsCount >= posts.length && (
                <p className="col-span-3 text-center py-4 text-text-lighter">Não existem mais postagens.</p>
            )}

            { isOpenModal && <Modal setIsOpenModal={setIsOpenModal} post={modalPostOpened} /> }

        </div>

    )
}