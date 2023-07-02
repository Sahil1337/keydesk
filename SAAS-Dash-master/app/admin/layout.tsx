'use client'
import Sidebar from "@/components/Sidebar"
import { useAdmin } from "@/hooks/admin"
import { login } from "@/utils/api"
import { useState } from "react"
import { toast } from "react-hot-toast"

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { isLogged, setIsLogged } = useAdmin()
    const [secret, setSecret] = useState("")

    const loginBtn = () => {
        if (secret.length < 1) return toast.error("Secret key is required")

        login(secret).then((res) => {
            if (res) {
                setIsLogged(true)
                toast.success("Logged in")
            } else {
                toast.error("Invalid secret key")
            }
        })
    }

    return (
        <div className="flex flex-row w-screen h-screen">
            {isLogged ? (
                <>
                    <Sidebar />
                    <div className="h-full w-1/6"></div>
                    <div className="flex flex-col grow">
                        {children}
                    </div>
                </>
            ) : (
                <div className="flex flex-col justify-center items-center w-full h-full">
                    <div className="bg-gray-800 p-5 md:w-1/2 w-3/4 text-white rounded-xl m-4">
                        <div className="text-2xl font-semibold text-white text-center">Login with secret</div>
                        <div className="flex flex-col justify-center items-center mt-5">
                            <input className="bg-gray-700 rounded-xl p-2 text-white w-full outline-none" placeholder="Put your secret key here" onChange={(e) => setSecret(e.target.value)} value={secret} />
                            <button className="bg-green-700 rounded-xl p-2 text-white mt-3 w-1/2 hover:bg-green-800 outline-none" onClick={loginBtn}>Login</button>
                        </div>
                    </div>
                </div>
            )
            }
        </div >
    )
}