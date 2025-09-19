import React from "react";
import "./RecipeCard.css";

export default function RecipeCard({
  name,
  cookingTime,
  difficulty,
  description,
  image,
  ingredients = [],
  dietaryTags = [],
}) {
  const difficultyClass = {
    Easy: "difficulty-easy",
    Medium: "difficulty-medium",
    Hard: "difficulty-hard",
  }[difficulty] || "";

  return (
    <div className="recipe-card">
      <div className="recipe-image-container">
        {image && image.trim() ? (
          <img
            src={image}
            alt={name}
            className="recipe-image"
            onError={e => { e.target.onerror = null; e.target.src = "https://source.unsplash.com/400x200/?food"; }}
          />
        ) : (
          <div className="recipe-image-placeholder">Recipe Image</div>
        )}
      </div>
      <div className="recipe-content">
        <div className="recipe-header-row">
          <h2 className="recipe-title">{name}</h2>
          <span className="recipe-time">{cookingTime} mins</span>
        </div>
        <div className={`recipe-difficulty ${difficultyClass}`}>{difficulty}</div>
        {description && <p className="recipe-description">{description}</p>}
        {dietaryTags.length > 0 && (
          <div className="recipe-tags">
            {dietaryTags.map((tag) => (
              <span key={tag} className={`recipe-tag tag-${tag.toLowerCase().replace(/[^a-z0-9]/g, "")}`}>{tag}</span>
            ))}
          </div>
        )}
        {ingredients.length > 0 && (
          <div className="recipe-ingredients">
            <span className="ingredients-label">Ingredients:</span> {ingredients.join(", ")}
          </div>
        )}
      </div>
    </div>
  );
}
