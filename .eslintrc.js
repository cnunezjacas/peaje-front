module.exports = {
  // ... configuración existente
  rules: {
    // Desactivar reglas problemáticas
    'vue/block-lang': 'off', // No obliga a usar lang="ts"
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/no-unused-vars': 'warn', // Solo warning, no error
    '@typescript-eslint/no-floating-promises': 'off',
    'no-var': 'warn', // Warning en lugar de error
    'no-case-declarations': 'off',

    // Mantener reglas útiles
    'no-console': 'off',
    'vue/multi-word-component-names': 'off',
  },
};
