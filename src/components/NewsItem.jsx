import image from '../assets/news.jpg'
const NewsItem = ({ title, description, src, url }) => {
  return (
    <div 
      className="card bg-dark text-light mb-3 d-inline-block my-3 mx-3" 
      style={{ width: "18rem" }}  
    >
      <img 
        src={src ? src : image}  // fallback image
        className="card-img-top"
        style={{ height: "200px", objectFit: "cover" }}           //  uniform image fit
        alt="news"
      />
      <div className="card-body">
        <h5 className="card-title">{title ? title.slice(0,50) : "News Title"}</h5>
        <p className="card-text">{description ? description.slice(0,90) : "No description available."}</p>
        <a href={url} className="btn btn-primary" target="_blank">Read More</a>
      </div>
    </div>
  );
};

export default NewsItem;


