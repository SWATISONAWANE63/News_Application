
import { useEffect, useState } from "react";
import NewsItem from "./NewsItem.jsx"; 


const NewsBoard = ({category}) => {
  const [articles, setArticles] = useState([]);

  // useEffect((category) => {
  //   let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;
  //   fetch(url)
  //     .then(response => response.json())   
  //     .then(data => setArticles(data.articles));
  // }, [category]);
  useEffect(() => {
  let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;

  fetch(url)
    .then(res => res.json())
    .then(data => setArticles(data.articles || []));
}, [category]);

  return (
    <div>
      <h2 className="text-center">
        Latest <span className="badge bg-danger">News</span>
      </h2>

      {articles.map((newsItem, index) => {
        return (
          <NewsItem
            key={index}
            title={newsItem.title}           
            description={newsItem.description}
            src={newsItem.urlToImage}
            url={newsItem.url}
          />
        );
      })}
    </div>
  );
};

export default NewsBoard;
