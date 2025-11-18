import { DUMMY_NEWS } from "@/dummy-news";
import { notFound } from "next/navigation";

async function ImagePage({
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
    <>
      <div className="fullscreen-image">
        <img src={`/images/news/${news.image}`} alt={news.title} />
      </div>
    </>
  );
}

export default ImagePage;