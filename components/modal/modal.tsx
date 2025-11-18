
"use client"
import { NewsType } from "@/types/news";
import { useRouter } from "next/navigation";

export default function ModalComponent({ news }: { news: NewsType }) {
  const router = useRouter()

  return (
    <>
      <div className="modal-backdrop" onClick={() => { router.back() }}>
        <dialog className="modal" open>
          <div className="fullscreen-image">
            <img src={`/images/news/${news.image}`} alt={news.title} />
          </div>
        </dialog>
      </div>
    </>
  );
}