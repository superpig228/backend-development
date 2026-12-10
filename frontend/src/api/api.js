const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}

export const fetchRecipes = () => request('/api/recipes');

export const fetchRecipeById = (id) => request(`/api/recipes/${id}`);

export async function askQuestion(query) {
  const data = await request('/api/ask', {
    method: 'POST',
    body: JSON.stringify({ query }),
  });
  return data.answer;
}
