import { getArticles } from "./services/getarticles";
import CardArticle from "./components/card_article";

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <div className="p-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article: any) => (
        <CardArticle
          key={article.id}
          img={article.urlimage}
          title={article.title}
          desc={article.description}
          author={article.author}
        />
      ))}
    </div>
  );
}
