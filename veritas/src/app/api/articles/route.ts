import { NextResponse } from "next/server";
import { getArticles } from "@/lib/store";
import { DEMO_ARTICLES } from "@/app/components/articleData";

export async function GET() {
  const real = getArticles();
  const articles = real.length > 0 ? real : DEMO_ARTICLES;
  return NextResponse.json({ articles, isDemoData: real.length === 0 });
}
