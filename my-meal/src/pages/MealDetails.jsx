import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function MealDetails() {
  const { id } = useParams();

  const [meal, setMeal] = useState(null);

  useEffect(() => {
    async function getMeal() {
      const res = await fetch( "https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}"   );

      const data = await res.json();
      setMeal(data.meals[0]);
    }

    getMeal();
  }, [id]);

  if (!meal) return <h2>Loading...</h2>;

  return (
    <div className="details">
      <h1>{meal.strMeal}</h1>

      <img src={meal.strMealThumb} width="350" alt="" />

      <h3>Category: {meal.strCategory}</h3>

      <h3>Area: {meal.strArea}</h3>

      <p>{meal.strInstructions}</p>

      {meal.strYoutube && (
        <a href={meal.strYoutube} target="_blank" rel="noreferrer">
          Watch on YouTube
        </a>
      )}
    </div>
  );
}

export default MealDetails;