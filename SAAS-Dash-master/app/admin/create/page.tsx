'use client'
import { useState } from "react"
import { toast } from "react-hot-toast"
import { createKey } from "@/utils/api"
import ms from "ms"

export default function Admin() {
    const [key, setKey] = useState("")
    const [lifetime, setLifetime] = useState(false)
    const [timeToggle, setTimeToggle] = useState(false)
    const [time, setTime] = useState("")
    const [visisble, setVisible] = useState(false)
    const [name, setName] = useState("")
    const [note, setNote] = useState("")

    //Data from API
    const [hwid, setHwid] = useState("")
    const [used, setUsed] = useState(false)
    const [endsin, setEndsin] = useState("")
    const [dLifetime, setDLifetime] = useState(false)

    const create = async () => {
        if (key.length < 1) return toast.error("Please enter a key!")
        if (!lifetime && time.length < 1) return toast.error("Please enter a time!")

        let tim = ms(time)

        if (isNaN(tim)) return toast.error("Please enter a valid time!")
        if (timeToggle) tim += Date.now()

        //Create key
        createKey(key, tim, lifetime, name, note).then((res: any) => {
            if (res.error) return toast.error(res.error)
            toast.success("Successfully created key!")

            res = JSON.parse(res);

            setVisible(true)
            setHwid(res.hwid)
            setUsed(res.used)
            setEndsin(new Date(res.endsIn).toLocaleDateString('en', {
                dateStyle: "long"
            }) + " " + new Date(res.endsIn).toLocaleTimeString('en', {
                timeStyle: "short"
            }))
            setDLifetime(res.lifetime)
        })
    }

    return (
        <div className="flex flex-col w-full h-full justify-center items-center">
            <div className="bg-gray-800 m-5 p-5 w-1/2 text-white rounded-xl h-fit flex flex-col items-center">
                <div className="text-2xl font-semibold text-center">Create a key</div>
                <div className="flex flex-row justify-center mt-2 align-middle items-center w-full">
                    <div className="text-xl p-2">Key:</div>
                    <input type="text" className="bg-gray-700 w-full m-2 p-2 rounded-xl outline-none" placeholder="Enter a secret key..." value={key} onChange={(e) => setKey(e.target.value)} />
                </div>
                <div className="flex flex-row justify-between w-full">
                    <div className="flex flex-row justify-left mt-2 align-middle items-center w-full">
                        <div className="text-xl p-2">Lifetime:</div>
                        <input type="checkbox" className="bg-gray-700 m-2 p-2 rounded-xl outline-none w-5 h-5 cursor-pointer" placeholder="Lifetime" checked={lifetime} onChange={(e) => setLifetime(e.target.checked)} />
                    </div>
                    <div className="grow"></div>
                    <div className="flex flex-row justify-center mt-2 align-middle items-center w-full">
                        <div className="text-xl p-2">Time:</div>
                        {timeToggle ?
                            <input type="text" className="bg-gray-700 w-full m-2 p-2 rounded-xl outline-none grow" placeholder="Time" value={time} onChange={(e) => setTime(e.target.value)} />
                            :
                            <input type="datetime-local" className="bg-gray-700 w-full m-2 p-2 rounded-xl outline-none" placeholder="Time" value={time} onChange={(e) => setTime(e.target.value)} />
                        }
                        <div className="text-xl p-2 cursor-pointer hover:bg-gray-700 rounded-xl" onClick={() => setTimeToggle(!timeToggle)}>
                            {
                                timeToggle ?
                                <svg className="h-6 w-6 inline-block" fill="white" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 2c-.55 0-1 .45-1 1v1H8V3c0-.55-.45-1-1-1s-1 .45-1 1v1H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-1V3c0-.55-.45-1-1-1zm2 18H5V10h14v10zm-8-7c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1zm-4 0c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1zm8 0c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1zm-4 4c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1zm-4 0c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1zm8 0c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1z"></path></svg>
                                :
                                <svg className="h-6 w-6 inline-block" fill="white" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-.22-13h-.06c-.4 0-.72.32-.72.72v4.72c0 .35.18.68.49.86l4.15 2.49c.34.2.78.1.98-.24.21-.34.1-.79-.25-.99l-3.87-2.3V7.72c0-.4-.32-.72-.72-.72z"></path></svg>
                            }
                        </div>
                    </div>
                </div>
                <div className="flex flex-row justify-center mt-2 align-middle items-center w-full">
                    <div className="text-xl p-2">Name:</div>
                    <input type="text" className="bg-gray-700 w-full m-2 p-2 rounded-xl outline-none" placeholder="Enter a name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="flex flex-col justify-center mt-2 align-middle items-center w-full">
                    <div className="text-xl p-2">Note:</div>
                    <textarea className="bg-gray-700 w-full m-2 p-2 rounded-xl outline-none" placeholder="Enter note" value={note} onChange={(e) => setNote(e.target.value)} />
                </div>
                <div className="text-lg font-semibold text-center mt-2 cursor-pointer hover:bg-green-700 p-2 rounded-xl w-1/3 bg-green-600" onClick={create}>Create</div>
            </div>

            <div className={"bg-gray-800 p-5 md:w-1/2 w-3/4 text-white rounded-xl" + (visisble ? "" : " hidden")}>
                <div className="md:text-2xl text-xl font-semibold text-center">Key Info</div>
                <div className="flex justify-between mt-2">
                    <div className="md:text-lg text-sm">Hwid:</div>
                    <div className="md:text-lg text-sm font-semibold">{hwid}</div>
                </div>
                <div className="flex justify-between mt-2">
                    <div className="md:text-lg text-sm">Used:</div>
                    <div className="md:text-lg text-sm font-semibold">{used ? "Yes" : "No"}</div>
                </div>
                <div className="flex justify-between mt-2">
                    <div className="md:text-lg text-sm">Lifetime:</div>
                    <div className="md:text-lg text-sm font-semibold">{dLifetime ? "Yes" : "No"}</div>
                </div>
                <div className="flex justify-between mt-2">
                    <div className="md:text-lg text-sm">Ends in:</div>
                    <div className="md:text-lg text-sm font-semibold">{endsin}</div>
                </div>
            </div>
        </div>
    )
}