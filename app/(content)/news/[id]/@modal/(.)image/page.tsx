import ModalComponent from "@/components/modal/modal";
import { DUMMY_NEWS } from "@/dummy-news";
import { notFound } from "next/navigation";

async function InterceptImagePage({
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
      <ModalComponent news={news} />
    </>
  );
}

export default InterceptImagePage;