import { DUMMY_NEWS } from "@/dummy-news";

export function GET() {
  return Response.json(DUMMY_NEWS)
}