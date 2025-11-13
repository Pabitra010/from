"use server";
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";
import { supabase } from "@/utils/supabase/server";


const SupabaseClient = supabase;

export const handlers = NextAuth({
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
        GithubProvider({
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        })
    ],

    session: { strategy: "jwt" },

    callbacks: {
        async signIn({ user }) {
            try {
                await SupabaseClient.from("users").upsert({
                    email: user.email,
                    name: user.name,
                    image: user.image,
                    role: "user",
                },
                    { onConflict: "email" }
                );
            } catch (error) {
                console.error("Supabase upsert error:", error)
            }
            return true;
        },
        
        async jwt({token,user}){
            if(user?.email){
                try{
                    const {data,error} = await SupabaseClient.from("users").select("id ,role").eq("email",user.email).single();
                    if(!error && data){
                        token.id = data.id;
                        token.role = data.role;
                    }
                } catch (error) {
                    console.error("Supabase JWT error:", error);
                }
            }
            return token;
        },

        async session({ session,token }) {
            if(session?.user){
               
                    session.user.id = token.id;
                    session.user.role = token.role;

            }
            return session;
        },
    },
});