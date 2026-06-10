import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHelmetSafety, faGear } from "@fortawesome/free-solid-svg-icons";
import {VictoryBar, VictoryChart, VictoryLine, VictoryPie, VictoryTheme} from "victory";
import React, {useEffect, useState} from "react";
import {Post, View} from "@/src/types";
import {collection, query, where, onSnapshot} from "@firebase/firestore";
import {db} from "@/src/lib/firebase";
import useAuth from "@/src/hooks/useAuth";

export default function PostsStatistics({ posts }: {posts: Post[]}) {
    const [barData, setBarData] = useState([]);
    const [pieData, setPieData] = useState([]);
    const [timeLineData, setTimeLineData] = useState([]);
    const [totalViews, setTotalViews] = useState(0);
    const { user } = useAuth();

    useEffect(() => {
        if (!user?.displayName) return;

        const docsRef = collection(db, "views");
        const q = query(docsRef, where("postAuthor", "==", user.displayName));

        const unsubscribe = onSnapshot(q, (querySnap) => {
            const viewsList: View[] =  querySnap.docs.map(doc => {
                const data = doc.data();
                return {
                    id: data.id,
                    postAuthor: data.postAuthor,
                    postId: data.postId,
                    postName: data.postName,
                    viewedAt: data.viewedAt,
                } as View
            });

            setTotalViews(viewsList.length);

            const timeData: Record<string, number> = {};

            viewsList.forEach(view => {
                if (!view.viewedAt) return;
                const dateObj = view.viewedAt.toDate();
                const dateKey = dateObj.toISOString().split('T')[0];

                if (timeData[dateKey]) {
                    timeData[dateKey] += 1;
                } else {
                    timeData[dateKey] = 1;
                }
            });

            const timelineData = Object.keys(timeData).map(dataNorm => {
                return {
                    "x": new Date(dataNorm + "T00:00:00"),
                    "y": timeData[dataNorm]
                }
            });

            timelineData.sort((a, b) => a.x.getTime() - b.x.getTime());

            setTimeLineData(timelineData);
        }, (error) =>{
            console.log("Erro ao carregar as views: ", error);
        });

        return () => unsubscribe();
    }, [user?.displayName]);

    useEffect(() => {
        if (!posts) return;

        const viewData = posts.map(post => {
            return { "x": post.name || "Sem nome", "y": post.visualizations || 0}
        });

        setBarData(viewData);
        setPieData(viewData);

    }, [posts]);

    const maxYValue = timeLineData.length > 0
        ? Math.max(...timeLineData.map(d => d.y))
        : 10;

    return (
        <div className="w-full flex flex-col items-center justify-center text-center p-4">

            <h2 className="text-3xl font-bold font-serif text-[#333] inline-block mb-8 w-full text-left relative pl-4">
                Acessos Totais: {totalViews}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mb-12">
                {/* pie chart */}
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
                    <h3 className="font-bold text-[#333] mb-2 font-serif">Proporção de Visualizações</h3>
                    <VictoryPie
                        data={pieData}
                        theme={VictoryTheme.material}
                        width={300}
                        height={300}
                    />
                </div>

                {/* bar chart */}
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
                    <h3 className="font-bold text-[#333] mb-2 font-serif">Acessos por Cachorrinho</h3>
                    <VictoryChart
                        domainPadding={{ x: 40 }}
                        theme={VictoryTheme.material}
                        width={350}
                        height={300}
                    >
                        <VictoryBar data={barData} style={{ data: { fill: "#fb1" } }} />
                    </VictoryChart>
                </div>
            </div>

            {/* timeline */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm w-full max-w-4xl flex flex-col items-center">
                <h3 className="font-bold text-[#333] mb-4 font-serif">Histórico de Visualizações Diárias</h3>
                {timeLineData.length > 0 ? (
                    <VictoryChart
                        theme={VictoryTheme.material}
                        width={700}
                        height={300}
                        domain={{ y: [0, maxYValue < 5 ? 5 : maxYValue + 2] }}
                        scale={{ x: "time" }}
                    >
                        <VictoryLine
                            data={timeLineData}
                            style={{ data: { stroke: "#fb1", strokeWidth: 3 } }}
                        />
                    </VictoryChart>
                ) : (
                    <p className="py-12 text-gray-400 italic">Nenhum dado de acesso registrado em datas anteriores.</p>
                )}
            </div>
        </div>
    );
}