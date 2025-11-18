import NewsList from "@/components/news/news-list";
import { getLatestNews } from "@/libs/dummy-helper";

function DefaultLatest() {
  const latestNews = getLatestNews()
  return (
    <>
      <h2> Latest Page</h2>
      <NewsList allNews={latestNews} />
    </>
  );
}

export default DefaultLatest;