import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import prettier from 'eslint-config-prettier/flat'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig(
	globalIgnores(['node_modules/', 'coverage/']),
	js.configs.recommended,
	tseslint.configs.strictTypeChecked,
	tseslint.configs.stylisticTypeChecked,
	{
		languageOptions: {
			globals: globals.node,
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname,
			},
		},
		rules: {
			'@typescript-eslint/consistent-type-imports': 'error',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
			],
			// node:test's test()/describe() return promises the runner handles itself.
			'@typescript-eslint/no-floating-promises': [
				'error',
				{
					allowForKnownSafeCalls: [
						{
							from: 'package',
							package: 'node:test',
							name: ['test', 'it', 'describe', 'suite'],
						},
					],
				},
			],

			// Functions are `const` arrow functions, not declarations: `const f = () => {}`.
			'func-style': ['error', 'expression'],
			'prefer-arrow-callback': 'error',
			'no-restricted-syntax': [
				'error',
				{
					// Plain `function` expressions (callbacks are left to prefer-arrow-callback). Methods,
					// getters/setters and generators are allowed, since they have no arrow equivalent.
					selector:
						'FunctionExpression:not([generator=true]):not(CallExpression > FunctionExpression.arguments):not(MethodDefinition > FunctionExpression):not(Property[method=true] > FunctionExpression):not(Property[kind=/^(get|set)$/] > FunctionExpression)',
					message: 'Use an arrow function instead of a function expression.',
				},
			],
			'arrow-body-style': ['error', 'as-needed'],

			// No relying on hoisting: everything must be declared before it is used.
			'no-use-before-define': 'off',
			'@typescript-eslint/no-use-before-define': [
				'error',
				{
					functions: true,
					classes: true,
					variables: true,
					enums: true,
					typedefs: true,
					allowNamedExports: false,
					// Types may still refer forward, which recursive type definitions need.
					ignoreTypeReferences: true,
				},
			],
			'@typescript-eslint/no-unnecessary-condition': [
				'error',
				{
					allowConstantLoopConditions: true,
				},
			],
		},
	},
	{
		files: ['**/*.js', '**/*.mjs'],
		extends: [tseslint.configs.disableTypeChecked],
	},
	// Must come last: turns off rules that conflict with Prettier.
	prettier,
)
