export interface Comment {
    author: string;
    text: string;
}

export interface Post {
    id: string;
    userId: string;
    path: string;
    visualizations: number;
    name?: string | 0;
    author: string;
    weight?: number;
    age?: number;
    comments?: Comment[];
}