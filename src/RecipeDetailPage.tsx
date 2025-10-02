import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

interface RecipeDetail {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing: number;
  rating: number;
  image: string;
  tags: string[];
  mealType: string[];
}

export default function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [recipe, setRecipe] = useState<RecipeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetchRecipeDetail = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://dummyjson.com/recipes/${id}`);
        if (!res.ok) throw new Error("Failed to fetch recipe details");
        const data = await res.json();
        setRecipe(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipeDetail();
  }, [id]);

  if (loading) return <div className="detail-status"><p>Loading recipe details...</p></div>;
  if (error) return <div className="detail-status"><p>Error: {error}</p></div>;
  if (!recipe) return <div className="detail-status"><p>Recipe not found.</p></div>;

  const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes;

  return (
    <div className="recipe-detail-container">
      <Link to="/" className="back-button">← 모든 레시피 보기</Link>
      <div className="recipe-detail-main-content">
        <div className="recipe-detail-image-wrapper">
          <img src={recipe.image} alt={recipe.name} className="recipe-detail-image" />
        </div>

        <div className="recipe-detail-header-info">
          <div className="header-text">
            <h1>{recipe.name}</h1>
            <span className="recipe-difficulty-detail">{recipe.difficulty}</span>
          </div>
          <div className="recipe-time-info">
            <p><strong>총 요리시간</strong> {totalTime}분</p>
            <p><strong>준비시간</strong> {recipe.prepTimeMinutes}분</p>
            <p><strong>조리시간</strong> {recipe.cookTimeMinutes}분</p>
          </div>
          <div className="recipe-detail-tags">
            {recipe.tags.map((tag, index) => (
              <span key={index} className="recipe-tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="recipe-detail-ingredients-section">
        <h2>재료</h2>
        <p className="recipe-ingredients-list">
          {recipe.ingredients.join(", ")}
        </p>
      </div>
      
      <div className="recipe-detail-section">
        <h2>레시피</h2>
        <ol className="recipe-instructions-list">
          {recipe.instructions.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </div>

      <div className="recipe-detail-section">
        <h2>요리 정보</h2>
        <div className="recipe-extra-info">
          <p><strong>유형:</strong> {recipe.cuisine}</p>
          <p><strong>음식특징:</strong> {recipe.mealType.join(", ")}</p>
          <p><strong>칼로리:</strong> {recipe.caloriesPerServing} kcal</p>
          <p><strong>별점:</strong> {recipe.rating} / 5</p>
        </div>
      </div>
    </div>
  );
}