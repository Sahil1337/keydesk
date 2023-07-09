'use client'
import { useState, useEffect } from "react"
import { toast } from "react-hot-toast"
import { getKeys, resetHwid, deleteKey } from "@/utils/api"

export interface IKey {
    _id: string
    used: boolean
    ip: string
    lifetime: boolean
    hwid: string
    endsIn: number
    isOpen?: boolean
    name: string
    note: string
}

export default function Admin() {
    const [keys, setKeys] = useState<IKey[]>([])

    const fetchKeys = () => {
        getKeys().then(async (res: any) => {
            if (res.error) return toast.error(res.error)
            console.log(res.message)
            setKeys(res.message)
        })
    }

    const resetHwidBtn = (key: string) => {
        resetHwid(key).then(async (res: any) => {
            if (res.error) return toast.error(res.error)
            console.log(res.message)
            toast.success(res.message)
            fetchKeys()
        })
    }

    const deleteBtn = (key: string) => {
        deleteKey(key).then(async (res: any) => {
            if (res.error) return toast.error(res.error)
            console.log(res.message)
            toast.success(res.message)
            fetchKeys()
        })
    }

    useEffect(() => {
        fetchKeys()
    }, [])

    return (
        <div className="flex flex-col w-full justify-center items-center">
            <div className="text-2xl font-semibold mt-5">Total Keys: {keys.length}</div>
            {keys.map((key, index) => {
                const getVs = () => {
                    return keys[index].isOpen ? true : false
                }
                const setVs = (v: boolean) => {
                    const newKeys = keys.map((x, inx) => {
                        if (inx == index) {
                            x.isOpen = v ? false : true
                        }
                        return x
                    })
                    setKeys(newKeys)
                }

                return (<div className="flex flex-col bg-gray-800 rounded-xl text-white m-5 p-3 w-2/3 items-center" key={key._id}>
                    <div className="flex flex-row align-middle items-center w-full">
                        <div className="text-lg">{index + 1}.&nbsp;&nbsp;</div>
                        <div className="text-xl font-semibold">Key: {key._id}</div>
                        <div className="grow text-2xl text-center"></div>
                    </div>
                    <div className="flex flex-row align-middle items-center w-full justify-center mt-5">
                        <div
                            className="cursor-pointer text-lg bg-blue-600 rounded-md p-1 pl-7 pr-7 hover:bg-blue-800 m-2" onClick={() => setVs(getVs())}>
                            View Key&nbsp;&nbsp;
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 inline-block" fill="none" viewBox="0 0 24 24"
                                stroke="currentColor" style={{
                                    transform: getVs() ? "rotate(180deg)" : "rotate(0deg)",
                                }}>
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </div>
                        <div
                            className="cursor-pointer text-lg bg-green-600 rounded-md p-1 pl-7 pr-7 hover:bg-green-800 m-2"
                            onClick={() => resetHwidBtn(key._id)}>
                            Reset HWID</div>
                        <div className="cursor-pointer text-lg bg-red-600 rounded-md p-1 pl-7 pr-7 hover:bg-red-800 m-2"
                            onClick={() => deleteBtn(key._id)}>
                            Delete</div>
                    </div>
                    <div className={"bg-gray-700 p-5 md:w-3/4 w-3/4 text-white rounded-xl mt-5" + (getVs() ? "" : " hidden")}>
                        <div className="md:text-2xl text-xl font-semibold text-center">Key Info</div>
                        <div className="flex justify-between mt-2">
                            <div className="md:text-lg text-sm">Name:</div>
                            <div className="md:text-lg text-sm font-semibold">{key.name}</div>
                        </div>
                        <div className="flex justify-between mt-2">
                            <div className="md:text-lg text-sm">Hwid:</div>
                            <div className="md:text-lg text-sm font-semibold">{key.hwid}</div>
                        </div>
                        <div className="flex justify-between mt-2">
                            <div className="md:text-lg text-sm">Used:</div>
                            <div className="md:text-lg text-sm font-semibold">{key.used ? "Yes" : "No"}</div>
                        </div>
                        <div className="flex justify-between mt-2">
                            <div className="md:text-lg text-sm">Lifetime:</div>
                            <div className="md:text-lg text-sm font-semibold">{key.lifetime ? "Yes" : "No"}</div>
                        </div>
                        <div className="flex justify-between mt-2">
                            <div className="md:text-lg text-sm">IP:</div>
                            <div className="md:text-lg text-sm font-semibold">{key.ip}</div>
                        </div>
                        <div className="flex justify-between mt-2">
                            <div className="md:text-lg text-sm">Ends in:</div>
                            <div className="md:text-lg text-sm font-semibold">{
                                new Date(key.endsIn).toLocaleDateString('en', {
                                    dateStyle: "long"
                                }) + " " + new Date(key.endsIn).toLocaleTimeString('en', {
                                    timeStyle: "short"
                                })
                            }</div>
                        </div>
                        <div className="flex justify-between mt-2">
                            <div className="md:text-lg text-sm">Note:</div>
                            <div className="md:text-lg text-sm font-semibold">{key.note}</div>
                        </div>
                    </div>
                </div>)
            })}
        </div>
    )
}