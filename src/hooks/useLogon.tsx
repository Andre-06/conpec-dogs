import {createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile} from "@firebase/auth";
import {auth} from "@/src/lib/firebase";
import {useRouter} from "next/navigation";
import {useState} from "react";

export default function useLogon () {
    const router = useRouter()
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string>(null)

    const logon = async ({username, email, password}) => {
        setLoading(true)
        setError(null)

        try {
            const cred = await createUserWithEmailAndPassword(auth, email, password)

            await updateProfile(cred.user, {
                displayName: username
            })
            await cred.user.reload();

            router.push("/profile")
            router.refresh()

        } catch (error: Error) {
            console.log(error)
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    return { logon, error, loading}
}