"use client"

import { getRecentUser } from '@/actions/guestbook';
import { BookOpenText } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AvatarCircles } from './ui/avatar-circles';

const GuestbookCard = ({ title }: { title: string }) => {

    const [recentUsers, setRecentUsers] = useState<{ id: string; image: string | null }[]>([]);
    const [remainingCount, setRemainingCount] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const result = await getRecentUser();
                
                if (result && !('error' in result)) {
                    const users = result.recentUser || [];
                    const total = result.totalUserCount || 0;
                    
                    setRecentUsers(users);
                    setRemainingCount(Math.max(0, total - users.length));
                }
            } catch (error) {
                console.error("Failed to fetch visitors", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchUsers();
    }, []);
    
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

                    <div className="flex -space-x-3 mt-1 h-7">
                        {isLoading ? (
                            <span className="text-xs text-zinc-500">Loading visitors...</span>
                        ) : (
                            <>
                                <AvatarCircles avatarUrls={recentUsers.map(user => user.image || "")} numPeople={remainingCount} />
                            </>
                        )}
                    </div>   

                </div>
            </div>
        </div>
    );
};

export default GuestbookCard;
