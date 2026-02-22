import { useState } from 'react';
import type { AppState } from './types';
import { useHistory } from './hooks/useHistory';
import { SetupScreen } from './components/SetupScreen';
import { EditorScreen } from './components/EditorScreen';

export function App() {
  const [appState, setAppState] = useState<AppState | null>(null);
  const { blocks, setBlocks, undo, redo, canUndo, canRedo } = useHistory([]);

  const handleStart = (state: AppState) => {
    setAppState(state);
    setBlocks([]);
  };

  const handleBack = () => {
    setAppState(null);
  };

  if (!appState) {
    return <SetupScreen onStart={handleStart} />;
  }

  return (
    <EditorScreen
      state={appState}
      blocks={blocks}
      canUndo={canUndo}
      canRedo={canRedo}
      onBlocksChange={setBlocks}
      onUndo={undo}
      onRedo={redo}
      onBack={handleBack}
    />
  );
}

export default App;
