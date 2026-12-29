import { education } from "../portfolio-markdown"

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  return new Response(education, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  })
}
