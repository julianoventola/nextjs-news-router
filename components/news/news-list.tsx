import { NewsType } from "@/types/news";
import Link from "next/link";

function NewsList({ allNews }: { allNews: NewsType[] }) {
  return (
    <ul className="news-list">
      {allNews.map((news) => (
        <li key={news.id}>
          <Link href={`/news/${news.slug}`}>
            <img src={`/images/news/${news.image}`} alt={news.title} />
            <span>{news.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default NewsList;