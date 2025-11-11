module.exports = {
  // Use the standard config as a base
  extends: [
    'stylelint-config-standard',
    // This extension overrides rules to allow Tailwind's syntax (e.g., @tailwind)
    'stylelint-config-tailwindcss',
  ],
  rules: {
    // Add any custom CSS rules here (e.g., enforcing class ordering)
  },
}
