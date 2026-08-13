import { Routes, Route } from "react-router-dom";
import Categories from "./pages/Categories";
import Meals from "./pages/Meals";
import MealDetails from "./pages/MealDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Categories />} />
      <Route path="/category/:name" element={<Meals />} />
      <Route path="/meal/:id" element={<MealDetails />} />
    </Routes>
  );
}

export default App;



