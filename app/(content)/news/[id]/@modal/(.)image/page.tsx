// import { DUMMY_NEWS } from "@/dummy-news";
import ModalComponent from "@/components/modal/modal";
import { getNewsItem } from "@/libs/news";
import { notFound } from "next/navigation";

async function InterceptImagePage({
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
      <ModalComponent news={news} />
    </>
  );
}

export default InterceptImagePage;