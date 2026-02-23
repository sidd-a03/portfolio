"use client"

import { signIn, signOut, useSession } from '@/lib/auth-client';
import { Pen, LogOut, Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { FaGithub, FaGoogle } from 'react-icons/fa6';
import { useState } from 'react';
import { submitMessage } from '@/actions/guestbook';

const MessageCard = () => {

    const { data: session, isPending } = useSession();
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleLogin = async (providerName: "github" | "google") => {
        await signIn.social({
            provider: providerName,
            callbackURL: "/guestbook"
        })
    }

    const clientSubmit = async (formData: FormData) => {
        setIsSubmitting(true);
        setError('');
        const result = await submitMessage(formData)
        if (result?.error) {
            setError(result.error)
        } else {
            setMessage('')
        }
        setIsSubmitting(false)
    }

    return (
        <div className="flex w-full h-full flex-col p-4 lg:p-2">
            <div className="flex h-full flex-col justify-center relative z-10 w-full">
                <div className="flex flex-col items-center justify-center p-6 border border-zinc-200/60 dark:border-white/10 bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900/50 dark:to-black/50 backdrop-blur-sm rounded-3xl shadow-xl gap-3 min-h-[160px]">
                    {isPending ? (
                        <div className="flex items-center justify-center w-full h-full min-h-[100px]">
                            <div className="animate-pulse bg-zinc-800/50 h-8 w-32 rounded-full"></div>
                        </div>
                    ) : session ? (
                        <div className="w-full flex flex-col gap-3">
                            <div className="flex items-center justify-between w-full mb-1">
                                <div className="flex items-center gap-2">
                                    {session.user?.image ? (
                                        <img src={session.user.image} alt={session.user.name || "User"} className="w-6 h-6 rounded-full" />
                                    ) : (
                                        <div className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700"></div>
                                    )}
                                    <span className="text-sm font-medium text-zinc-300">{session.user?.name || "User"}</span>
                                </div>
                                <button
                                    onClick={async () => await signOut()}
                                    className="p-1.5 text-zinc-400 hover:text-red-400 bg-zinc-800/50 hover:bg-red-400/10 rounded-lg transition-colors duration-300"
                                    title="Sign out"
                                >
                                    <LogOut className="h-4 w-4" />
                                </button>
                            </div>
                            <form action={clientSubmit} className="flex flex-col gap-2">
                                <input 
                                    type="text" 
                                    name="message" // MUST have a name attribute for FormData to catch it
                                    value={message}
                                    onChange={(e) => {
                                        setMessage(e.target.value);
                                        if (error) setError(""); // Clear error when they start typing again
                                    }}
                                    placeholder="Your message..." 
                                    className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-600 transition-all"
                                    disabled={isSubmitting}
                                />
                                
                                {/* Show Zod errors beautifully */}
                                {error && <p className="text-xs text-red-400 px-1">{error}</p>}

                                <div className="flex justify-end mt-1">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting || !message.trim()}
                                        className="flex items-center justify-center gap-2 bg-zinc-100 hover:bg-white text-zinc-900 font-medium py-1.5 px-4 rounded-full transition-colors duration-300 text-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? (
                                            <Loader2 className="h-3 w-3 animate-spin" />
                                        ) : (
                                            <Pen className='h-3 w-3' />
                                        )}
                                        {isSubmitting ? 'Submitting...' : 'Submit'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    ) : (<div className="flex flex-col items-center justify-center gap-4 w-full h-full min-h-[100px]">
                            <p className="text-zinc-400 text-sm text-center font-outfit">
                                Leave a trace of your visit.
                            </p>
                            <Dialog>
                                <DialogTrigger className='flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-medium py-2 px-6 rounded-full transition-colors duration-300 w-full max-w-[200px] border border-zinc-700 cursor-pointer'>
                                    <Pen className='h-4 w-4' />
                                    write a message
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-md bg-zinc-950/90 border border-zinc-800/80 backdrop-blur-xl p-6 rounded-3xl shadow-2xl">
                                    <DialogHeader className="mb-2">
                                        <DialogTitle className='font-outfit font-medium text-xl text-zinc-100 text-center'>
                                            Sign in to write
                                        </DialogTitle>
                                        <DialogDescription className="text-zinc-400 text-sm text-center">
                                            Login to my portfolio to leave a message.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className='flex flex-col gap-3 mt-2'>
                                        <button
                                            onClick={() => handleLogin("github")}
                                            className="flex w-full items-center justify-center gap-3 bg-zinc-200 hover:bg-white text-zinc-900 font-semibold py-3 px-4 rounded-2xl transition-all duration-300 text-sm cursor-pointer shadow-sm hover:shadow-md"
                                        >
                                            <FaGithub className='h-5 w-5' />
                                            Continue with Github
                                        </button>
                                        <button
                                            onClick={() => handleLogin("google")}
                                            className="flex w-full items-center justify-center gap-3 bg-zinc-200 hover:bg-white text-zinc-900 font-semibold py-3 px-4 rounded-2xl transition-all duration-300 text-sm cursor-pointer shadow-sm hover:shadow-md"
                                        >
                                            <FaGoogle className='h-5 w-5' />
                                            Continue with Google
                                        </button>
                                    </div>
                                </DialogContent>
                            </Dialog>                            
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MessageCard;
