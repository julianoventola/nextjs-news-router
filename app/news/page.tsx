import Link from "next/link";

import { DUMMY_NEWS } from "@/dummy-news";
import NewsList from "@/components/news/news-list";

function News() {
  return (
    <>
      <h1>News Page</h1>
      <NewsList allNews={DUMMY_NEWS}/>
    </>
  );
}

export default News;