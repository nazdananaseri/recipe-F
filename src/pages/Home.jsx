import { useState } from "react";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";
import { searchRecipes } from "../components/services/api";

function Home() {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (ingredients) => {
        try {
            setLoading(true);
            setError("");
            const res = await searchRecipes(ingredients);
            // API might return different structure, safely handle it
            setRecipes(res.data || []);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch recipes. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>🍳 Recipe Finder</h1>
            <SearchBar onSearch={handleSearch} />

            {loading && <p>Loading recipes...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", marginTop: "20px" }}>
                {recipes && recipes.length > 0 ? (
                    recipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)
                ) : (
                    !loading && <p>No recipes found. Try typing ingredients above!</p>
                )}
            </div>
        </div>
    );
}

export default Home;