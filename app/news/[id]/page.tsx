
import { DUMMY_NEWS } from "@/dummy-news";
import { notFound } from "next/navigation";

async function NewsDetails({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const news = DUMMY_NEWS.find((news) => news.slug == id)
  if (!news) {
    notFound()
  }
  return (
    <article className="news-article">
      <header>
        <img src={`/images/news/${news?.image}`} alt={news?.title} />
        <h1>Info {news?.title}</h1>
        <time dateTime={news?.date}>{news?.date}</time>
      </header>
      <p>{news?.content}</p>
    </article>);
}

export default NewsDetails;