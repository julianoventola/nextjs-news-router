//import { DUMMY_NEWS } from "@/dummy-news";
import { getNewsItem } from "@/libs/news";
import { notFound } from "next/navigation";

async function ImagePage({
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
    <>
      <div className="fullscreen-image">
        <img src={`/images/news/${news.image}`} alt={news.title} />
      </div>
    </>
  );
}

export default ImagePage;