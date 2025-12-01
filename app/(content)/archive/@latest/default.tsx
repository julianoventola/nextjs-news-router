import NewsList from "@/components/news/news-list";
import { getLatestNews } from "@/libs/news";

async function DefaultLatest() {
  const latestNews = await getLatestNews()
  return (
    <>
      <h2> Latest Page</h2>
      <NewsList allNews={latestNews} />
    </>
  );
}

export default DefaultLatest;