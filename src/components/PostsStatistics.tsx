import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHelmetSafety, faGear } from "@fortawesome/free-solid-svg-icons";

export default function PostsStatistics() {
    return (
        <div className="w-full flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="relative mb-8 flex items-center justify-center">
                <div className="absolute opacity-10 text-[#fb1] animate-[spin_8s_linear_infinite]">
                    <FontAwesomeIcon icon={faGear} className="w-32 h-32" />
                </div>
                <div className="text-[#fb1] drop-shadow-sm z-10">
                    <FontAwesomeIcon icon={faHelmetSafety} className="w-20 h-20" />
                </div>
            </div>

            <h2 className="text-3xl font-serif font-bold text-[#333] mb-3 relative inline-block">
                Estatísticas em Construção
            </h2>

            <p className="text-gray-500 max-w-md leading-relaxed">
                Estamos farejando os gráficos. Volte em breve!
            </p>

            <div className="mt-8 flex gap-1.5 opacity-40">
                <span className="w-8 h-2 bg-[#fb1] rounded-sm transform -skew-x-12"></span>
                <span className="w-8 h-2 bg-[#333] rounded-sm transform -skew-x-12"></span>
                <span className="w-8 h-2 bg-[#fb1] rounded-sm transform -skew-x-12"></span>
                <span className="w-8 h-2 bg-[#333] rounded-sm transform -skew-x-12"></span>
            </div>
        </div>
    );
}