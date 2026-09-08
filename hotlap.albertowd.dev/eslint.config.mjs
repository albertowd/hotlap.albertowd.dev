import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  rules: {
    // This codebase has always written `fn (args)`, as the old shared config required.
    '@stylistic/space-before-function-paren': ['error', 'always'],
    // Keys stay alphabetised, matching how this project has always been written.
    'vue/attributes-order': ['error', { alphabetical: true }],
    // v-data-table's per-column slots are named `item.<key>`, which the rule
    // would otherwise read as a modifier.
    'vue/valid-v-slot': ['error', { allowModifiers: true }]
  }
})
