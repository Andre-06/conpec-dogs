export default function PostsStatistics () {
    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-gray-100">
                <p className="text-2xl font-serif text-[#333]">Acessos: 6</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Mock visual para o gráfico de rosca */}
                <div className="bg-white p-8 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col items-center justify-center aspect-square">
                    <div className="w-40 h-40 rounded-full border-[24px] border-[#333] mb-6"></div>
                    <span className="text-sm text-[#333] font-bold">Lados</span>
                </div>

                {/* Mock visual para o gráfico de barras */}
                <div className="bg-white p-8 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col justify-end items-center aspect-square pb-12 relative">
                    <div className="w-10 h-48 bg-[#333] rounded-t-sm z-10"></div>
                    <div className="w-full h-px bg-gray-300 absolute bottom-12 left-0"></div>
                    <div className="w-px h-full bg-gray-300 absolute left-12 top-0"></div>
                    <span className="absolute bottom-4 text-sm text-[#333] font-bold">Valores</span>
                </div>
            </div>
        </div>
    );
}