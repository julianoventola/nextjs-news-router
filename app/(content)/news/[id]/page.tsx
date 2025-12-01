
// import { DUMMY_NEWS } from "@/dummy-news";
import { notFound } from "next/navigation";
import Link from 'next/link';
import { getNewsItem } from "@/libs/news";

async function NewsDetails({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const news = await getNewsItem(id)
  if (!news) {
    notFound()
  }

  return (
    <article className="news-article">
      <header>
        <Link href={`/news/${news.slug}/image`}>
          <img src={`/images/news/${news?.image}`} alt={news?.title} />
        </Link>
        <h1>Info {news?.title}</h1>
        <time dateTime={news?.date}>{news?.date}</time>
      </header>
      <p>{news?.content}</p>
    </article>);
}

export default NewsDetails;