import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function Meals() {
  const { name } = useParams();

  const [meals, setMeals] = useState([]);

  useEffect(() => {
    async function getMeals() {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}"
      );

      const data = await res.json();
      setMeals(data.meals);
    }

    getMeals();
  }, [name]);

  return (
    <>
      <h1>{name} Meals</h1>

      <div className="container">
        {meals.map((meal) => (
          <Link
            key={meal.idMeal}
            to={`/meal/${meal.idMeal}`}
            className="card"
          >
            <img src={meal.strMealThumb} alt="" />
            <h3>{meal.strMeal}</h3>
          </Link>
        ))}
      </div>
    </>
  );
}

export default Meals;
