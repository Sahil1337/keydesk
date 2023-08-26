import { login } from "@/utils/api";
import { useEffect, useState } from "react";

export const useAdmin = () => {
    const [isLogged, setIsLogged] = useState(false);

    useEffect(() => {
        const secret = localStorage.getItem("secret");
        if (secret) {
            setIsLogged(true)
            
            login(secret).then((res) => {
                if (res) setIsLogged(true)
                else localStorage.removeItem("secret")
            })
        }
    }, [])

    return {
        isLogged,
        setIsLogged
    }
}