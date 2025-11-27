import { useState } from "react";
import SearchBar from "./SearchBar";
import RecipeList from "./RecipeList";

const App =()=> {
  const [recipes, setRecipes] = useState([]);
  const getRecipes = async (query) => {
    if (!query) return;
    const url =
      'https://www.themealdb.com/api/json/v1/1/search.php?s=${query}';
    const response = await fetch(url);
    const data = await response.json();

    setRecipes(data.meals || []);
  };
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Recipe Finder</h1>
      <SearchBar onSearch={getRecipes} />
      <RecipeList recipes={recipes} />

    </div>
  );
};
export default App;

