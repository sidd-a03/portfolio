"use server"

import { auth } from "@/lib/auth";
import { z } from "zod";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";


const validateMessage = z.object({
    message: z.string().min(1, "Message must be at least 1 character").max(100, "Message must be at most 100 characters").transform((message) => message.trim())
})

const submitMessage = async (formData: FormData) => {
    try {
     const session = await auth.api.getSession({
        headers: await headers()
     })   
     if (!session?.user) {
        throw new Error("Unauthorized")
     }

     const rawMessage = formData.get("message")
     const message = validateMessage.safeParse({ message: rawMessage })

     if (!message.success) {
        return { error: message.error.issues[0].message }
     }
     await prisma.post.create({
        data: {
            content: message.data.message,
            userId: session.user.id
        }
     })
     
     revalidatePath("/guestbook")
     return { success: true }

    } catch (error) {
        console.error("Error submitting message:", error)
        return { error: "Failed to submit message" }
    }
}

export default submitMessage;