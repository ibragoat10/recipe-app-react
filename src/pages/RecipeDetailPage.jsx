import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRecipe, deleteRecipe } from '../services/api';

const RecipeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRecipe(id)
      .then(res => {
        setRecipe(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Voulez-vous vraiment supprimer cette recette ?")) {
      try {
        await deleteRecipe(id);
        navigate('/');
      } catch (error) {
        alert("Erreur lors de la suppression");
      }
    }
  };

  if (loading) return <p style={{ textAlign: 'center' }}>Chargement... 👨‍🍳</p>;
  if (!recipe) return <p style={{ textAlign: 'center' }}>Recette introuvable.</p>;

  return (
    <div style={detailStyle}>
      <button onClick={() => navigate(-1)} style={backBtnStyle}>⬅️ Retour</button>
      
      <div style={headerStyle}>
        <h1>{recipe.title}</h1>
        <div style={actionGroupStyle}>
          <button 
            onClick={() => navigate(`/edit/${recipe.id}`)} 
            style={editBtnStyle}>
            ✏️ Modifier
          </button>
          
          <button 
            onClick={handleDelete} 
            style={deleteBtnStyle}>
            🗑️ Supprimer
          </button>
        </div>
      </div>

      <p><strong>Catégorie :</strong> {recipe.category} | ⏱️ {recipe.prepTime} min</p>
      <p style={descStyle}>{recipe.description}</p>
      
      <h3>Ingrédients</h3>
      <ul>
        {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
      </ul>

      <h3>Étapes</h3>
      <ol>
        {recipe.steps.map((step, i) => <li key={i}>{step}</li>)}
      </ol>
    </div>
  );
};

const detailStyle = {
  backgroundColor: 'white',
  padding: '2rem',
  borderRadius: '15px',
  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
  maxWidth: '800px',
  margin: '0 auto'
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '1rem',
  marginTop: '1rem'
};

const actionGroupStyle = {
  display: 'flex',
  gap: '10px'
};

const backBtnStyle = {
  background: 'none',
  border: '1px solid #ddd',
  padding: '5px 15px',
  borderRadius: '5px',
  cursor: 'pointer'
};

const editBtnStyle = {
  backgroundColor: '#ffc107',
  color: 'black',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer'
};

const deleteBtnStyle = {
  backgroundColor: '#dc3545',
  color: 'white',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer'
};

const descStyle = {
  fontSize: '1.1rem',
  lineHeight: '1.6',
  color: '#444',
  borderLeft: '4px solid #646cff',
  paddingLeft: '1rem',
  margin: '1.5rem 0'
};


export default RecipeDetailPage;