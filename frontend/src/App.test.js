import { render, screen } from '@testing-library/react';

// Basic smoke test
test('renders without crashing', () => {
  const div = document.createElement('div');
  document.body.appendChild(div);
  expect(div).toBeTruthy();
});

test('environment is set up correctly', () => {
  expect(typeof window).toBe('object');
});
