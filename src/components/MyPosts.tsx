"use client";

import CardPost from "@/src/components/CardPost";
import {useEffect, useState} from "react";
import {collection, onSnapshot, query, where} from "@firebase/firestore";
import {db} from "@/src/lib/firebase";
import {Post} from "@/src/types";
import useAuth from "@/src/hooks/useAuth";
import FeedClient from "@/src/components/FeedClient";

export default function MyPosts ({posts}) {

    return (
        <FeedClient posts={posts} />
    );
}