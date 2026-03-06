import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRecipe, createRecipe, updateRecipe } from '../services/api';

const RecipeFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    ingredients: '',
    steps: '',
    prepTime: 0,
    category: 'plat'
  });

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      getRecipe(id).then(res => {
        const recipe = res.data;
        setFormData({
          ...recipe,
          ingredients: recipe.ingredients.join(', '),
          steps: recipe.steps.join('\n')
        });
      });
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: name === 'prepTime' ? Number(value) : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const formattedData = {
      ...formData,
      ingredients: formData.ingredients.split(',').map(i => i.trim()),
      steps: formData.steps.split('\n').filter(s => s.trim() !== '')
    };

    try {
      if (isEditMode) {
        await updateRecipe(id, formattedData);
      } else {
        await createRecipe(formattedData);
      }
      navigate('/');
    } catch (err) {
      alert("Erreur lors de l'enregistrement");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={formContainerStyle}>
      <h1>{isEditMode ? 'Modifier la recette' : 'Ajouter une recette'}</h1>
      <form onSubmit={handleSubmit} style={formStyle}>
        <input name="title" placeholder="Titre" value={formData.title} onChange={handleChange} required />
        <textarea name="description" placeholder="Description courte" value={formData.description} onChange={handleChange} required />
        <input name="ingredients" placeholder="Ingrédients (séparés par une virgule)" value={formData.ingredients} onChange={handleChange} required />
        <textarea name="steps" placeholder="Étapes (une par ligne)" value={formData.steps} onChange={handleChange} required />
        <input type="number" name="prepTime" placeholder="Temps (min)" value={formData.prepTime} onChange={handleChange} required />
        
        <select name="category" value={formData.category} onChange={handleChange}>
          <option value="entrée">Entrée</option>
          <option value="plat">Plat</option>
          <option value="dessert">Dessert</option>
        </select>

        <div style={{ display: 'flex', gap: '10px', marginTop: '1rem' }}>
          <button type="submit" disabled={submitting} style={saveBtnStyle}>
            {submitting ? 'Envoi...' : 'Enregistrer'}
          </button>
          <button type="button" onClick={() => navigate(-1)} style={cancelBtnStyle}>Annuler</button>
        </div>
      </form>
    </div>
  );
};

const formContainerStyle = { background: 'white', padding: '2rem', borderRadius: '15px' };
const formStyle = { display: 'flex', flexDirection: 'column', gap: '15px' };
const saveBtnStyle = { backgroundColor: '#646cff', color: 'white', padding: '10px', border: 'none', borderRadius: '8px', cursor: 'pointer' };
const cancelBtnStyle = { backgroundColor: '#ccc', color: 'black', padding: '10px', border: 'none', borderRadius: '8px', cursor: 'pointer' };

export default RecipeFormPage;