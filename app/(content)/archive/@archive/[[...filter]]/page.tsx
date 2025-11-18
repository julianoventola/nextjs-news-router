import NewsList from "@/components/news/news-list";
import { getAvailableNewsMonths, getAvailableNewsYears, getNewsForYear, getNewsForYearAndMonth } from "@/libs/dummy-helper";
import Link from "next/link";

async function YearPage({
  params,
}: {
  params: Promise<{ filter: string }>
}) {
  const { filter } = await params
  const year = filter?.[0]
  const month = filter?.[1]
  let links = getAvailableNewsYears()

  let news
  if (year && !month) {
    news = getNewsForYear(year)
    links = getAvailableNewsMonths(year)
  }

  if (year && month) {
    news = getNewsForYearAndMonth(year, month)
    links = []
  }

  if (year && !getAvailableNewsYears().includes(Number(year))
    || month && !getAvailableNewsMonths(year).includes(Number(month))) {
    throw new Error("Invalid filter");

  }


  let newsContent: string | React.ReactNode = "No news found for the selected period."

  if (news && news.length > 0) {
    newsContent = <NewsList allNews={news} />
  }
  return (
    <>
      <header id="archive-header">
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

      {newsContent}
    </>
  );
}

export default YearPage;