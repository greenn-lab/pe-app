import { useCallback, useEffect, useReducer } from 'react';
import type { Block } from '../types';

const MAX_HISTORY = 50;

interface HistoryState {
  past: Block[][];
  present: Block[];
  future: Block[][];
}

type HistoryAction = { type: 'SET'; blocks: Block[] } | { type: 'UNDO' } | { type: 'REDO' };

function historyReducer(state: HistoryState, action: HistoryAction): HistoryState {
  switch (action.type) {
    case 'SET': {
      const past = [...state.past, state.present].slice(-MAX_HISTORY);
      return { past, present: action.blocks, future: [] };
    }
    case 'UNDO': {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      const past = state.past.slice(0, -1);
      const future = [state.present, ...state.future];
      return { past, present: previous, future };
    }
    case 'REDO': {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      const future = state.future.slice(1);
      const past = [...state.past, state.present];
      return { past, present: next, future };
    }
  }
}

export function useHistory(initialBlocks: Block[]) {
  const [state, dispatch] = useReducer(historyReducer, {
    past: [],
    present: initialBlocks,
    future: [],
  });

  const setBlocks = useCallback((blocks: Block[]) => {
    dispatch({ type: 'SET', blocks });
  }, []);

  const undo = useCallback(() => dispatch({ type: 'UNDO' }), []);
  const redo = useCallback(() => dispatch({ type: 'REDO' }), []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z' && !e.shiftKey) {
          e.preventDefault();
          dispatch({ type: 'UNDO' });
        } else if ((e.key === 'z' && e.shiftKey) || e.key === 'y') {
          e.preventDefault();
          dispatch({ type: 'REDO' });
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return {
    blocks: state.present,
    setBlocks,
    undo,
    redo,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
  };
}
