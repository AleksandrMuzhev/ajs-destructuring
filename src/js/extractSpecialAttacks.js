export default function extractSpecialAttacks(character) {
  if (!character.special || !Array.isArray(character.special)) {
    return [];
  }
  
  return character.special.map((attack) => ({
    id: attack.id,
    name: attack.name,
    icon: attack.icon,
    description: attack.description || 'Описание недоступно'
  }));
}