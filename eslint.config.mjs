import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";
import eslintPluginPrettier from "eslint-plugin-prettier";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  
  // Base Configuration for project rules and Prettier plugin
  {
    files: ["**/*.{js,jsx,ts,tsx}"], 
    
    plugins: {
      prettier: eslintPluginPrettier,
    },
    
    rules: {
      "prettier/prettier": "error", 
    },
  },
  
  // Prettier config MUST be the LAST configuration item
  prettier, 

  // Global file exclusions (the correct modern way)
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "node_modules/**",
  ]),
]);

export default eslintConfig;