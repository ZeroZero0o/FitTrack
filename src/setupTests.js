import '@testing-library/jest-dom';

// Моки для CSS файлов (на случай прямых импортов в тестируемых модулях)
jest.mock('./App.css', () => ({}));
jest.mock('./index.css', () => ({}));

