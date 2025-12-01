//import { DUMMY_NEWS } from "@/dummy-news";
import NewsList from "@/components/news/news-list";
import { getAllNews } from "@/libs/news";

async function News() {
  // const response = await fetch("http://localhost:8080/news")
  // if (!response.ok) {
  //   throw new Error("Failed to fecth news");
  // }

  // const news: NewsType[] = await response.json()

  const news = await getAllNews()

  return (
    <>
      <h1>News Page</h1>
      <NewsList allNews={news} />
    </>
  );
}

export default News;