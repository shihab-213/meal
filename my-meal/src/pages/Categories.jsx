import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
      );

      const data = await res.json();
      setCategories(data.categories);
      setLoading(false);
    }

    loadData();
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="container">
      {categories.map((item) => (
        <Link
          key={item.idCategory}
          to={`/category/${item.strCategory}`}
          className="card"
        >
          <img src={item.strCategoryThumb} alt="" />
          <h3>{item.strCategory}</h3>
        </Link>
      ))}
    </div>
  );
}

export default Categories;