import health from '../hero';

//Первый вариант
test('health status healthy', () => {
  const result = health({name: 'Маг', health: 90});

  expect(result).toBe('healthy');
});

test('health status wounded', () => {
  const result = health({name: 'Маг', health: 40});

  expect(result).toBe('wounded');
});

test('health status critical', () => {
  const result = health({name: 'Маг', health: 10});

  expect(result).toBe('critical');
});

//Второй вариант
test.each(
    [
        ['green', {name: 'Маг', health: 90}, 'healthy'],
        ['yellow', {name: 'Маг', health: 40}, 'wounded'],
        ['red', {name: 'Маг', health: 10}, 'critical'],
    ]
)('testing health', (__, currentHealth, statusHealth) => {
    expect(health(currentHealth)).toBe(statusHealth);
});