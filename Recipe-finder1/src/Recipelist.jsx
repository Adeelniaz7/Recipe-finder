const RecipeList =({recipes})=>{
    if(recipes.length ===0) {
        return <p style={{textAlign:"center"}}>No recipes found...</p>
    }
    return(
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:"20px",marginTop:"20px",}}>
        {recipes.map((recipe)=>(
            <div 
            key={recipe.idMeal}
            style={{
                padding:"15px",
                border:"1px solid #ddd",
                borderRadius:"10px",
                textAlign:"center",
                background:"#fff",
            }}
            >
                <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                style={{width:"100%",borderRadius:"10px"}}
                />
                <h3>{recipe.strMeal}</h3>
                <p>{recipe.strArea}</p>
                <a
                 href={recipe.strYoutube}
                target="_blank"
                style={{
                    textDecoration:"none",
                    color:"#ff5c33",
                    fontWeight:"bold",
                }}
                >
                    Watch Recipe
                </a>
                </div>
        ))}
        </div>
    );
};
export default RecipeList;