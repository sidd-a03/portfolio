"use server"

import { auth } from "@/lib/auth";
import { z } from "zod";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { bgColor } from "@/lib/utils";


const validateMessage = z.object({
    message: z.string().min(1, "Message must be at least 1 character").max(100, "Message must be at most 100 characters").transform((message) => message.trim())
})

export const submitMessage = async (formData: FormData) => {
    try {
     const session = await auth.api.getSession({
        headers: await headers()
     })   
     if (!session?.user) {
        return { error: "Failed to submit message" };
     }

     const rawMessage = formData.get("message")
     const message = validateMessage.safeParse({ message: rawMessage })

     if (!message.success) {
        return { error: message.error.issues[0].message }
     }

     const randomColor = bgColor();

     await prisma.post.create({
        data: {
            content: message.data.message,
            userId: session.user.id,
            color: randomColor
        }
     })
     
     revalidatePath("/guestbook")
     return { success: true }

    } catch (error) {
        console.error("Error submitting message:", error)
        return { error: "Failed to submit message" }
    }
}

export const deleteMessage = async (postId: string) => {
   try {
      const session = await auth.api.getSession({
         headers: await headers()
      })
      if (!session?.user) {
         return { error: "Unauthorized" }
      }
      const post = await prisma.post.findUnique({
         where: {
            id: postId
         }
      })
      if (!post) {
         return { error: "Post not found" }
      }
      
      const isAuthor = post.userId === session.user.id
      const isAdmin = session.user.role === "ADMIN"
      
      if (!isAuthor && !isAdmin) {
         return { error: "Unauthorized" }
      }

      await prisma.post.delete({
         where: {
            id: postId
         }
      })
      revalidatePath("/guestbook")
      return { success: true }
   } catch (error) {
      console.error("Error deleting message:", error)
      return { error: "Failed to delete message" }
   }
}

export const editMessage = async (postId: string, message: string) => {
   try {
      const session = await auth.api.getSession({
         headers: await headers()
      })
      if (!session?.user) {
         return { error: "Unauthorized" }
      }

      const validatedFields = validateMessage.safeParse({ message: message })
      
      if (!validatedFields.success) {
         return { error: validatedFields.error.issues[0].message }
      }

      const post = await prisma.post.findUnique({
         where: {
            id: postId
         }
      })
      if (!post) {
         return { error: "Post not found" }
      }
      
      const isAuthor = post.userId === session.user.id
      const isAdmin = session.user.role === "ADMIN"
      
      if (!isAuthor && !isAdmin) {
         return { error: "Unauthorized" }
      }

      await prisma.post.update({
         where: {
            id: postId
         },
         data: {
            content: validatedFields.data.message
         }
      })
      revalidatePath("/guestbook")
      return { success: true }
   } catch (error) {
      console.error("Error editing message:", error)
      return { error: "Failed to edit message" }
   }
}

export const getMessage = async (page: number, limit: number = 12) => {
   try {
      const posts = await prisma.post.findMany({
         skip: page * limit,
         take: limit,
         orderBy: {
               updatedAt: 'desc',
         },
         include: {
               user: {
                  select: {
                     name: true,
                     image: true,
                     role: true,
                  }
               }
         }
      });

      return { posts };
    } catch (error) {
        console.error("Failed to load more messages:", error);
        return { error: "Failed to load messages" };
    }
}

export const getRecentUser = async () => {
   try {
      const recentUser = await prisma.user.findMany({
         where: {
            posts: { some: {} }
         },
         select: {
            id: true,
            image: true
         },
         take: 3,
         orderBy: {
            createdAt: "desc",
         },
      });

      const totalUserCount = await prisma.user.count({
         where: {
            posts: { some: {} }
         }
      })

      return { recentUser, totalUserCount };
   } catch (error) {
      console.error("Failed to load recent users:", error);
      return { error: "Failed to load recent users" };
   }
}