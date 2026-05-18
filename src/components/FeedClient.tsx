"use client";

import { useEffect, useState } from "react";
import CardPost from "@/src/components/CardPost";
import Modal from "@/src/components/Modal";
import { Post } from "@/src/types";

const POSTS_PER_BATCH: number = 6;

function gridRuleIndex(index: number) {
    if (index === 0) return 'col-span-1 row-span-1';
    if ((index - 1) % 6 === 0) return 'col-span-2 row-span-2';
    return 'col-span-1 row-span-1';
}

export default function FeedClient({posts}: Post[]) {
    const [isOpenModal, setIsOpenModal] = useState<boolean>(false);
    const [modalPostOpened, setModalPostOpened] = useState<Post>(null);
    const [visiblePostsCount, setVisiblePostsCount] = useState<number>(POSTS_PER_BATCH);

    useEffect(() => {
        const handleScroll = () => {
            const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 300;
            if (isAtBottom && visiblePostsCount < posts.length) {
                const newVisibleCount = Math.min(posts.length, visiblePostsCount + POSTS_PER_BATCH);
                setVisiblePostsCount(newVisibleCount);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [visiblePostsCount, posts.length]);

    return (
        <div className="grid grid-cols-3 grid-flow-dense gap-4 p-4 max-w-4xl mx-auto">
            {posts.slice(0, visiblePostsCount).map((post, index) => (
                <CardPost
                    key={post.id}
                    gridRule={gridRuleIndex(index)}
                    post={post}
                    setIsOpenModal={setIsOpenModal}
                    setModalPostOpened={setModalPostOpened}
                />
            ))}

            {visiblePostsCount >= posts.length && posts.length > 0 && (
                <p className="col-span-3 text-center py-4 text-gray-500 font-bold">
                    Não existem mais postagens.
                </p>
            )}

            {isOpenModal && <Modal setIsOpenModal={setIsOpenModal} post={modalPostOpened} />}
        </div>
    );
}