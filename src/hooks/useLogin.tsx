import {signInWithEmailAndPassword} from "@firebase/auth";
import {auth} from "@/src/lib/firebase";
import {useRouter} from "next/navigation";
import {useState} from "react";

export default function useLogin () {
    const router = useRouter();;
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>(null);

    const login = async ({email, password}) => {
        setLoading(true);
        setError(null);

        try {
            console.log("Tentando:", { email, password });
            await signInWithEmailAndPassword(auth, email, password);

            router.push("/profile")
        } catch (error: Error) {
            console.log(error);
            setError(error.message)
        } finally {
            setLoading(false)
        }
    };

    return { login, error, loading}
}