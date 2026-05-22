import {signOut} from "@firebase/auth";
import {auth} from "@/src/lib/firebase";
import {useRouter} from "next/navigation";
import {useState} from "react";

export default function useLogout () {
    const router = useRouter();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>(null);

    const logout = async () => {
        setLoading(true);
        setError(null);

        try {
            await signOut(auth);

            router.push("/feed");
            router.refresh()

        } catch (error: Error) {
            console.log(error);
            setError(error.message)
        } finally {
            setLoading(false)
        }
    };

    return { logout, error, loading}
}