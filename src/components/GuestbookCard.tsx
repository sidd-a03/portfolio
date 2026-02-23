import { BookOpenText } from 'lucide-react';
import Link from 'next/link';

const GuestbookCard = ({ title }: { title: string }) => {
    return (
        <div className="flex w-full h-full flex-col p-4 lg:p-2">
            <div className="flex items-center justify-between mb-6 shrink-0">
                <div className="flex gap-4">
                    <BookOpenText size={20} className="text-blue-500 group-hover:scale-110 transition-transform duration-300" />
                    <p className="font-outfit font-medium text-sm text-zinc-600 dark:text-zinc-400 uppercase">
                        GUEST BOOK
                    </p>
                </div>
            </div>

            <div className="flex h-full flex-col justify-center relative z-10 w-full">
                <div className="flex flex-col items-center justify-center p-6 border border-zinc-200/60 dark:border-white/10 bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900/50 dark:to-black/50 backdrop-blur-sm rounded-3xl shadow-xl gap-4 h-[160px]">
                    <p className="text-zinc-400 text-sm text-center font-outfit">
                        Leave a trace of your visit.
                    </p>
                    <Link href="/guestbook" className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-medium py-2 px-6 rounded-full transition-colors duration-300 w-full max-w-[200px] border border-zinc-700 cursor-pointer">
                        {title}
                    </Link>
                    <div className="flex -space-x-3 mt-1">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 border-2 border-[#121212] flex items-center justify-center text-[10px] text-white font-bold">JD</div>
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 border-2 border-[#121212] flex items-center justify-center text-[10px] text-white font-bold">AS</div>
                        <div className="w-7 h-7 rounded-full bg-zinc-800 border-2 border-[#121212] flex items-center justify-center text-[10px] text-zinc-400 font-bold">+12</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GuestbookCard;
