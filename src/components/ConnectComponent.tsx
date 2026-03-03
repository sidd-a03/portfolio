import { myEmail } from "@/constants"
import { ArrowUpRight, Mail } from "lucide-react"
import Link from "next/link"
import React from "react"

const ConnectComponent = () => {
  return (
    <Link
      href="mailto:hello@achinta.in"
      className="group flex flex-col justify-between rounded-xl bg-transparent border border-zinc-800 p-6 transition-colors duration-300 relative overflow-hidden"
    >
      <div className="absolute right-4 top-4">
        <ArrowUpRight className="h-6 w-6 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
      </div>
      
      <div className="bg-zinc-800 h-10 w-10 rounded-full flex items-center justify-center mb-4 group-hover:bg-zinc-700 transition-colors z-10">
        <Mail className="h-5 w-5 text-zinc-400 group-hover:text-zinc-300" />
      </div>
      <div className="z-10">
        <h3 className="text-xl font-semibold text-zinc-100 mb-1">Email Me</h3>
        <p className="font-outfit font-semibold text-zinc-500 text-lg">{myEmail}</p>
      </div>

      <div className="absolute -right-6 -bottom-6 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
        <Mail className="h-40 w-40 -rotate-12 text-white" />
      </div>
    </Link>
  )
}

export default ConnectComponent