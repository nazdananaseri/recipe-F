function RecipeCard({ recipe }) {
    return (
        <div style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "10px",
            textAlign: "center",
        }}>
            <h3>{recipe.title}</h3>
            {recipe.image && (
                <img src={recipe.image} alt={recipe.title} style={{ width: "100%", borderRadius: "8px" }} />
            )}
        </div>
    );
}

export default RecipeCard;