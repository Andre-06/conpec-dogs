"use client";

import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTableCells, faChartSimple, faPlus, faSignOut } from "@fortawesome/free-solid-svg-icons";
import MyPosts from "@/src/components/MyPosts";
import PostsStatistics from "@/src/components/PostsStatistics";
import PostForm from "@/src/components/PostForm";
import Modal from "@/src/components/Modal";
import useLogout from "@/src/hooks/useLogout";
import {Alert} from "@/src/components/ui/alert";

type Tab = 'posts' | 'estatisticas' | 'postar';

export default function Profile() {
    const [activeTab, setActiveTab] = useState<Tab>('posts');
    const [isOpenModal, setIsOpenModal] = useState(false);
    const [modalPostOpened, setModalPostOpened] = useState();
    const {logout, error, loading} = useLogout();

    const handleLogout = async (e: React.MouseEvent) => {
        e.preventDefault();
        await logout()
    };

    const getTitle = () => {
        switch (activeTab) {
            case 'posts': return "Minha Conta";
            case 'estatisticas': return "Estatísticas";
            case 'postar': return "Poste Sua Foto";
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto py-12">
            {(error ? <Alert variant="destructive"> {error} </Alert> : "" )}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <h1 className="text-4xl font-bold font-serif text-[#333] relative inline-block">
                    <span className="absolute left-[-16px] top-1/2 -translate-y-1 w-3 h-8 bg-[#fb1] rounded-sm"></span>
                    {getTitle()}
                </h1>

                <nav className="flex gap-4">
                    <button
                        onClick={() => setActiveTab('posts')}
                        className={`w-10 h-10 flex items-center justify-center rounded-md transition-colors ${
                            activeTab === 'posts' ? 'bg-[#fb1] text-[#764701]' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                    >
                        <FontAwesomeIcon icon={faTableCells} className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setActiveTab('estatisticas')}
                        className={`w-10 h-10 flex items-center justify-center rounded-md transition-colors ${
                            activeTab === 'estatisticas' ? 'bg-[#fb1] text-[#764701]' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                    >
                        <FontAwesomeIcon icon={faChartSimple} className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setActiveTab('postar')}
                        className={`w-10 h-10 flex items-center justify-center rounded-md transition-colors ${
                            activeTab === 'postar' ? 'bg-[#fb1] text-[#764701]' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                    >
                        <FontAwesomeIcon icon={faPlus} className="w-5 h-5" />
                    </button>
                    <button
                        onClick={handleLogout}
                        className={`w-10 h-10 flex items-center justify-center rounded-md transition-colors
                                    bg-gray-100 text-gray-500 hover:bg-gray-200 ${
                            loading ? "opacity-50" : 'opacity-100'
                        }`}
                    >
                        <FontAwesomeIcon icon={faSignOut} className="w-5 h-5" />
                    </button>
                </nav>
            </div>

            <div className="mt-8">
                {activeTab === 'posts' && <MyPosts setModalPostOpened={setModalPostOpened} setIsOpenModal={setIsOpenModal} />}
                {activeTab === 'estatisticas' && <PostsStatistics />}
                {activeTab === 'postar' && <PostForm setActiveTab={setActiveTab}/>}
            </div>


            { isOpenModal && <Modal setIsOpenModal={setIsOpenModal} post={modalPostOpened} /> }
        </div>
    );
}