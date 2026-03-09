import { LeetCodeResponse } from "@/types";
import { cache } from "react";

export const getLeetCodeStats = cache(async () => {
    const query = `
    query getPortfolioStats($username: String!) {
        allQuestionsCount {
            difficulty
            count
        }
        matchedUser(username: $username) {
            userCalendar {
                streak
                totalActiveDays
            }   
            languageProblemCount {
                languageName
                problemsSolved
            }
            submitStats: submitStatsGlobal {
                acSubmissionNum {
                    difficulty
                    count
                    submissions
                }
                totalSubmissionNum {
                    difficulty
                    count
                    submissions
                }
            }
        }
    }`

    const response = await fetch('https://leetcode.com/graphql', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36',
            'Referer': 'https://leetcode.com/',
        },
        body: JSON.stringify({ query, variables: { username: "sidd_a03" } }),
        next: { revalidate: 86400 }
    });

    if (!response.ok) {
        console.error("Failed to fetch LeetCode data:", response.statusText);
    }

    const data = await response.json() as LeetCodeResponse;

    const result = data.data;

    const languageName = result.matchedUser?.languageProblemCount[0].languageName;

    const totalEasy = result.allQuestionsCount.find((q) => q.difficulty === "Easy")?.count || 0;
    const totalMedium = result.allQuestionsCount.find((q) => q.difficulty === "Medium")?.count || 0;
    const totalHard = result.allQuestionsCount.find((q) => q.difficulty === "Hard")?.count || 0;

    const totalSolved = result.matchedUser?.submitStats.acSubmissionNum.find((q) => q.difficulty === "All")?.count || 0;

    const easySolved = result.matchedUser?.submitStats.acSubmissionNum.find((q) => q.difficulty === "Easy")?.count || 0;
    const mediumSolved = result.matchedUser?.submitStats.acSubmissionNum.find((q) => q.difficulty === "Medium")?.count || 0;
    const hardSolved = result.matchedUser?.submitStats.acSubmissionNum.find((q) => q.difficulty === "Hard")?.count || 0;

    const acceptedSubmissions = result.matchedUser?.submitStats.acSubmissionNum.find((q) => q.difficulty === "All")?.submissions || 0;

    const totalSubmissions = result.matchedUser?.submitStats.totalSubmissionNum.find((q) => q.difficulty === "All")?.submissions || 0;

    const accRate = totalSolved > 0 ? (acceptedSubmissions / totalSubmissions) * 100 : 0;

    const accRateFixed = accRate.toFixed(2);

    const totalActiveDays = result.matchedUser?.userCalendar?.totalActiveDays || 0;
    const streak = result.matchedUser?.userCalendar?.streak || 0;

    return {
        languageName,
        totalEasy,
        totalMedium,
        totalHard,
        totalSolved,
        easySolved,
        mediumSolved,
        hardSolved,
        accRateFixed,
        acceptedSubmissions,
        totalSubmissions,
        totalActiveDays,
        streak
    };

})