import {getArticles} from "@/lib/articles";import ArticleCard from "@/components/ArticleCard";
export const metadata={title:"Articles",description:"Read the latest NexaSphere articles and practical guides."};
export default async function Blog(){const articles=await getArticles();return <main className="page-wrap"><h1 className="page-title">Articles & insights</h1><p className="muted">Explore practical guides, explainers and fresh perspectives from across our topics.</p><div className="article-grid">{articles.map(a=><ArticleCard key={a.id} article={a}/>)}</div></main>}
