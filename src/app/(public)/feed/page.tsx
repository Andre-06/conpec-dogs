import { Post } from "@/src/types";
import FeedClient from "@/src/components/FeedClient";
import {adminDb} from "@/src/lib/firebase-admin";

async function getPostsFromDB(): Promise<Post[]>{

    try {
        const snapshot = await adminDb.collection("posts").get();
        const postList: Post[] = snapshot.docs.map(doc => {
            const data = doc.data();

            return {
                id: data.id,
                userId: data.userId,
                path: data.path,
                visualizations: data.visualizations,
                name: data.name,
                author: data.author,
                weight: data.weight,
                age: data.age,
                comments: data.comments || []
            } as Post;
        });

        return postList;
    } catch (error: Error) {
        console.log("Erro ao buscar no firebase: " + error.message);
        return [];
    }
}

export default async function Feed() {
    const posts = await getPostsFromDB();

    const fakePosts: Post[] = Array.from({ length: 18 }, (_, i) => ({
        id: i,
        userId: "",
        path: `https://picsum.photos/500/500?random=${i}`,
        visualizations: Math.floor(Math.random() * 10000),
        name: "Nome",
        author: "usuario",
        weight: 10,
        age: 10,
        comments: []
    } as Post));

    const allPosts = [...posts, ...fakePosts];

    return (
        <FeedClient posts={allPosts} />
    );
}