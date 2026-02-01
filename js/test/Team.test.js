import Team from '../Team.js';

describe('Класс Team', () => {
  let team;
  let n1, n2, n3;

  beforeEach(() => {
    team = new Team();
    n1 = { name: 'Лучник' };
    n2 = { name: 'Воин' };
    n3 = { name: 'Маг' };
  });

  test('добавляет персонажа', () => {
    team.add(n1);
    expect(team.members.size).toBe(1);
  });

  test('не добавляет дубликат', () => {
    team.add(n1);
    expect(() => team.add(n1)).toThrow('Персонаж уже существует в команде');
  });

  test('добавляет несколько персонажей', () => {
    team.addAll(n1, n2, n3);
    expect(team.members.size).toBe(3);
  });

  test('игнорирует дубликаты в addAll', () => {
    team.addAll(n1, n1, n2);
    expect(team.members.size).toBe(2);
  });

  test('конвертирует в массив', () => {
    team.addAll(n1, n2);
    const array = team.toArray();
    expect(array.length).toBe(2);
    expect(Array.isArray(array)).toBe(true);
  });
});