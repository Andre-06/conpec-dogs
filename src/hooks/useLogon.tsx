import {createUserWithEmailAndPassword, updateProfile} from "@firebase/auth";
import {auth, db} from "@/src/lib/firebase";
import {useRouter} from "next/navigation";
import {useState} from "react";
import {doc, getDoc, setDoc} from "@firebase/firestore";

export default function useLogon () {
    const router = useRouter();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>(null);

    const logon = async ({username, email, password}) => {
        setLoading(true);
        setError(null);

        const normUsername = username.trim().toLowerCase();

        if (!normUsername) {
            setLoading(false);
            setError("Insira um nome válido.");
            return;
        }

        try {
            const usernameRef = doc(db, "usernames", normUsername);
            const usernameSnap = await getDoc(usernameRef);

            if (usernameSnap.exists()){
                setLoading(false);
                setError("Esse nome de usuário já está sendo utilizado.");
                return;
            }

            const cred = await createUserWithEmailAndPassword(auth, email, password);

            await updateProfile(cred.user, {
                displayName: username
            });
            await cred.user.reload();

            await setDoc(usernameRef, {
                uid: cred.user.uid,
                email: email,
            });

            router.push("/profile");
            router.refresh()

        } catch (error: Error) {
            console.log(error);
            setError(error.message)
        } finally {
            setLoading(false)
        }
    };

    return { logon, error, loading}
}