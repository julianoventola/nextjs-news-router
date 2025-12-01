import NewsList from "@/components/news/news-list";
import { getAvailableNewsMonths, getAvailableNewsYears, getNewsForYear, getNewsForYearAndMonth } from "@/libs/news";
import Link from "next/link";
import { Suspense } from "react";

async function FilterHeader({ year, month }: { year: string, month: string }) {
  const availableYears = await getAvailableNewsYears()
  let links = availableYears

  if (year && !month) {
    links = await getAvailableNewsMonths(year)
  }
  if (year && month) {
    links = []
  }
  const availableMonths = await getAvailableNewsMonths(year)
  if (year && !availableYears.includes(year)
    || month && !availableMonths.includes(month)) {
    throw new Error("Invalid filter");
  }

  return <header id="archive-header">
    <nav>
      <ul>
        {links.map((link) => {
          const href = year ? `/archive/${year}/${link}` : `/archive/${link}`

          return (
            <li key={link}>
              <Link href={href}>{link}</Link>
            </li>
          )
        })}
      </ul>
    </nav>
  </header>
}

async function FilteredNews({ year, month }: { year: string, month: string }) {
  let news

  if (year && !month) {
    news = await getNewsForYear(year)
  } else if (year && month) {
    news = await getNewsForYearAndMonth(year, month)
  }

  let newsContent: string | React.ReactNode = "No news found for the selected period."

  if (news && news.length > 0) {
    newsContent = <NewsList allNews={news} />
  }
  return newsContent
}


async function YearPage({
  params,
}: {
  params: Promise<{ filter: string }>
}) {
  const { filter } = await params
  const year = filter?.[0]
  const month = filter?.[1]

  return (
    <>
      <Suspense fallback={<p>Loading Filter...</p>}>
        <FilterHeader month={month} year={year} />
      </Suspense>
      <Suspense fallback={<p>Loading news...</p>}>
        <FilteredNews year={year} month={month} />
      </Suspense>
    </>
  );
}

export default YearPage;