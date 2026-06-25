
import { describe, expect, it } from 'vitest';
import { renderHook, act } from '@testing-library/react-hooks';
import { useTodos } from './useTodos';

describe('useTodos hook', () => {
  it('should initialize with empty todos list and all filter', () => {
    const { result } = renderHook(() => useTodos());
    expect(result.current.todos).toEqual([]);
    expect(result.current.filter).toBe('all');
  });

  it('should add a new todo item', () => {
    const { result } = renderHook(() => useTodos());
    act(() => {
      result.current.addTodo('New todo item');
    });
    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].text).toBe('New todo item');
  });

  it('should toggle a todo item', () => {
    const { result } = renderHook(() => useTodos());
    act(() => {
      result.current.addTodo('New todo item');
    });
    expect(result.current.todos[0].completed).toBe(false);
    act(() => {
      result.current.toggleTodo(result.current.todos[0].id);
    });
    expect(result.current.todos[0].completed).toBe(true);
  });

  it('should delete a todo item', () => {
    const { result } = renderHook(() => useTodos());
    act(() => {
      result.current.addTodo('New todo item');
    });
    expect(result.current.todos).toHaveLength(1);
    act(() => {
      result.current.deleteTodo(result.current.todos[0].id);
    });
    expect(result.current.todos).toHaveLength(0);
  });

  it('should filter todos by all', () => {
    const { result } = renderHook(() => useTodos());
    act(() => {
      result.current.addTodo('New todo item 1');
      result.current.addTodo('New todo item 2');
      result.current.toggleTodo(result.current.todos[0].id);
    });
    expect(result.current.todos).toHaveLength(2);
  });

  it('should filter todos by active', () => {
    const { result } = renderHook(() => useTodos());
    act(() => {
      result.current.addTodo('New todo item 1');
      result.current.addTodo('New todo item 2');
      result.current.toggleTodo(result.current.todos[0].id);
      result.current.setFilter('active');
    });
    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].completed).toBe(false);
  });

  it('should filter todos by completed', () => {
    const { result } = renderHook(() => useTodos());
    act(() => {
      result.current.addTodo('New todo item 1');
      result.current.addTodo('New todo item 2');
      result.current.toggleTodo(result.current.todos[0].id);
      result.current.setFilter('completed');
    });
    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].completed).toBe(true);
  });

  it('should update remaining count', () => {
    const { result } = renderHook(() => useTodos());
    act(() => {
      result.current.addTodo('New todo item 1');
      result.current.addTodo('New todo item 2');
    });
    expect(result.current.remainingCount).toBe(2);
    act(() => {
      result.current.toggleTodo(result.current.todos[0].id);
    });
    expect(result.current.remainingCount).toBe(1);
  });
}
