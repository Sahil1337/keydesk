'use client'
import { useState } from "react"
import { toast } from "react-hot-toast"
import { getKeyInfo } from "@/utils/api"

export default function Home() {
  const [key, setKey] = useState("")
  const [visisble, setVisible] = useState(false)
  const [disabled, setDisabled] = useState(false)

  //Data from API
  const [hwid, setHwid] = useState("")
  const [used, setUsed] = useState(false)
  const [lifetime, setLifetime] = useState(false)
  const [endsin, setEndsin] = useState("")

  const submit = async () => {
    if (disabled) return
    if (key.length < 1) return toast.error("Please enter a key!")

    setDisabled(true)

    console.log(key);
    
    await getKeyInfo(key).then((res) => {
      if (res.error) {
        toast.error(res.error)
        setDisabled(false)
      } else {
        toast.success("Key found!")
        setVisible(true)
        setHwid(res.hwid)
        setUsed(res.used)
        setLifetime(res.lifetime)
        let date = new Date(res.endsIn)
        setEndsin(date.toLocaleDateString('en', {
          dateStyle: "long"
        }) + " " + date.toLocaleTimeString('en', {
          timeStyle: "short"
        }))
      }
    })
  }

  return (
    <div className="bg-gray-900 w-screen h-screen flex flex-row justify-around align-middle items-center">
      <div className={"bg-gray-800 p-5 md:w-1/2 w-3/4 text-white rounded-xl m-4 h-fit" + (visisble ? " hidden" : "")}>
        <div className="text-2xl font-semibold text-center">Enter your Key</div>
        <input type="text" className="bg-gray-700 w-full p-2 rounded-xl mt-2 outline-none" placeholder="Type your key here..." onChange={(e) => setKey(e.target.value)} value={key} disabled={disabled} />
        <div className="flex justify-center mt-2">
          <button className={"bg-green-600 p-2 rounded-xl w-fit pl-5 pr-5 hover:bg-green-800 cursor-pointer" + (disabled ? " opacity-50" : "")} onClick={submit} disabled={disabled}>Submit</button>
        </div>
      </div>

      <div className={"bg-gray-800 p-5 md:w-1/2 w-3/4 text-white rounded-xl" + (visisble ? "" : " hidden")} id="dashboard">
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
          <div className="md:text-lg text-sm font-semibold">{lifetime ? "Yes" : "No"}</div>
        </div>
        <div className="flex justify-between mt-2">
          <div className="md:text-lg text-sm">Ends in:</div>
          <div className="md:text-lg text-sm font-semibold">{endsin}</div>
        </div>
      </div>
    </div>
  )
}
