Project: Build a todo app with React, TypeScript, and Vite. Features: add todos, toggle complete, delete, filter (all/active/completed), counter showing remaining. Use a clean modern design with blue accent colors.

Files being built:
1. index.html, package.json, src/main.tsx, src/index.css
2. vite.config.ts, tsconfig.json
3. src/App.tsx, src/App.css
4. src/types/Todo.ts, src/hooks/useTodos.ts
5. src/components/TodoInput.tsx, src/components/TodoInput.css
6. src/components/TodoItem.tsx, src/components/TodoItem.css
7. src/components/TodoFilter.tsx, src/components/TodoFilter.css
8. src/components/RemainingCount.tsx, src/components/RemainingCount.css
9. src/styles/variables.css, src/styles/global.css
10. src/hooks/useTodos.test.ts
11. vitest.config.ts, src/setupTests.ts

TYPE CONTRACTS (ALL workers must use these exact types):
--- src/types/Todo.ts ---
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}
export type FilterType = 'all' | 'active' | 'completed';

--- src/hooks/useTodos.ts (MUST export these) ---
export function useTodos() {
  return {
    todos: Todo[],           // filtered list based on current filter
    filter: FilterType,
    setFilter: (f: FilterType) => void,
    addTodo: (text: string) => void,         // takes a STRING, not an object
    toggleTodo: (id: string) => void,        // takes string ID
    deleteTodo: (id: string) => void,        // takes string ID
    remainingCount: number,
  };
}

--- Component Prop Contracts (use EXACTLY these signatures) ---
TodoInput: { onAddTodo: (text: string) => void }
TodoItem: { todo: Todo; onToggle: (id: string) => void; onDelete: (id: string) => void }
TodoFilter: { filter: FilterType; setFilter: (f: FilterType) => void }
TodoCounter: { count: number }

DESIGN LANGUAGE (apply to all UI):
- Colors: cohesive palette (blues #3b82f6/#60a5fa/#1e40af, or slates #0f172a/#1e293b/#334155)
- Shadows: 0 4px 6px -1px rgba(0,0,0,0.1) for cards, 0 10px 15px -3px for modals
- Transitions: all 0.2s ease on hover/focus
- Typography: font-weight 600-700 headings, 14-16px body
- Spacing: 16-24px padding, 8-12px gap in flex/grid
- Border-radius: 8-12px for cards, 6px for buttons, 50% for circles
- Gradients: linear-gradient(135deg, start, end) for accents

CODE RULES:
- React functional components with hooks
- Export default for main components
- Import React in files that use JSX
- Import Todo from '../types/Todo' (or '../types') where needed

Return JSON: {"files": [{"path": "...", "content": "..."}]}