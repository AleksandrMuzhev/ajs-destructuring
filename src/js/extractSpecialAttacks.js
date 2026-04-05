export default function extractSpecialAttacks({ special = [] }) {
  if (!Array.isArray(special)) {
    return [];
  }
  
  return special.map(({ id, name, icon, description }) => ({
    id,
    name,
    icon,
    description: description || 'Описание недоступно'
  }));
}