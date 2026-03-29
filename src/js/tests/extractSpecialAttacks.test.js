import extractSpecialAttacks from '../extractSpecialAttacks';

describe('extractSpecialAttacks', () => {
  const character = {
    name: 'Лучник',
    type: 'Bowman',
    health: 50,
    level: 3,
    attack: 40,
    defence: 10,
    special: [
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон'
      },
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...'
      }
    ]
  };
  
  test('should extract special attacks with descriptions', () => {
    const result = extractSpecialAttacks(character);
    
    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон'
      },
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...',
        description: 'Описание недоступно'
      }
    ]);
  });
  
  test('should handle missing description', () => {
    const testCharacter = {
      special: [
        {
          id: 1,
          name: 'Test Attack',
          icon: 'test.png'
        }
      ]
    };
    
    const result = extractSpecialAttacks(testCharacter);
    
    expect(result[0].description).toBe('Описание недоступно');
  });
  
  test('should handle empty special array', () => {
    const testCharacter = {
      special: []
    };
    
    const result = extractSpecialAttacks(testCharacter);
    
    expect(result).toEqual([]);
  });
  
  test('should handle missing special property', () => {
    const testCharacter = {};
    
    const result = extractSpecialAttacks(testCharacter);
    
    expect(result).toEqual([]);
  });
  
  test('should handle special with null', () => {
    const testCharacter = {
      special: null
    };
    
    const result = extractSpecialAttacks(testCharacter);
    
    expect(result).toEqual([]);
  });
  
  test('should preserve all required fields', () => {
    const testCharacter = {
      special: [
        {
          id: 10,
          name: 'Power Attack',
          icon: 'power.png',
          description: 'Powerful attack'
        }
      ]
    };
    
    const result = extractSpecialAttacks(testCharacter);
    
    expect(result[0]).toHaveProperty('id', 10);
    expect(result[0]).toHaveProperty('name', 'Power Attack');
    expect(result[0]).toHaveProperty('icon', 'power.png');
    expect(result[0]).toHaveProperty('description', 'Powerful attack');
  });
  
  test('should handle multiple attacks with mixed descriptions', () => {
    const testCharacter = {
      special: [
        {
          id: 1,
          name: 'Attack 1',
          icon: 'icon1.png',
          description: 'Description 1'
        },
        {
          id: 2,
          name: 'Attack 2',
          icon: 'icon2.png'
        },
        {
          id: 3,
          name: 'Attack 3',
          icon: 'icon3.png',
          description: 'Description 3'
        }
      ]
    };
    
    const result = extractSpecialAttacks(testCharacter);
    
    expect(result).toEqual([
      { id: 1, name: 'Attack 1', icon: 'icon1.png', description: 'Description 1' },
      { id: 2, name: 'Attack 2', icon: 'icon2.png', description: 'Описание недоступно' },
      { id: 3, name: 'Attack 3', icon: 'icon3.png', description: 'Description 3' }
    ]);
  });
});