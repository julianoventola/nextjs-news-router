import { NewsType } from '@/types/news';
import sql from 'better-sqlite3';

const db = sql('data.db');

const delayTimeMs = 1500

export async function getAllNews() {
  const news = db.prepare('SELECT * FROM news').all() as NewsType[];
  await new Promise((resolve) => setTimeout(resolve, delayTimeMs));
  return news;
}

export async function getNewsItem(slug: string): Promise<NewsType> {
  const newsItem = db.prepare('SELECT * FROM news WHERE slug = ?').get(slug) as NewsType;

  await new Promise((resolve) => setTimeout(resolve, delayTimeMs));

  return newsItem;
}

export async function getLatestNews(): Promise<NewsType[]> {
  const latestNews = db
    .prepare('SELECT * FROM news ORDER BY date DESC LIMIT 3')
    .all() as NewsType[];
  await new Promise((resolve) => setTimeout(resolve, delayTimeMs));
  return latestNews;
}

interface NewsYearRow {
  year: string;
}

export async function getAvailableNewsYears(): Promise<string[]> {
  const rows = db
    .prepare("SELECT DISTINCT strftime('%Y', date) as year FROM news")
    .all() as NewsYearRow[];

  const years = rows.map((row: NewsYearRow) => row.year);

  await new Promise((resolve) => setTimeout(resolve, delayTimeMs));
  return years;
}

interface NewsMonthRow {
  month: string;
}

export async function getAvailableNewsMonths(year: string): Promise<string[]> {
  const rows = db
    .prepare(
      "SELECT DISTINCT strftime('%m', date) as month FROM news WHERE strftime('%Y', date) = ?"
    )
    .all(year) as NewsMonthRow[]
  const years = rows.map((row: NewsMonthRow) => row.month);
  await new Promise((resolve) => setTimeout(resolve, delayTimeMs));


  return years;
}

export async function getNewsForYear(year: string): Promise<NewsType[]> {
  const news = db
    .prepare(
      "SELECT * FROM news WHERE strftime('%Y', date) = ? ORDER BY date DESC"
    )
    .all(year) as NewsType[];;

  await new Promise((resolve) => setTimeout(resolve, delayTimeMs));

  return news;
}

export async function getNewsForYearAndMonth(year: string, month: string): Promise<NewsType[]> {
  const news = db
    .prepare(
      "SELECT * FROM news WHERE strftime('%Y', date) = ? AND strftime('%m', date) = ? ORDER BY date DESC"
    )
    .all(year, month) as NewsType[];

  await new Promise((resolve) => setTimeout(resolve, delayTimeMs));

  return news;
}