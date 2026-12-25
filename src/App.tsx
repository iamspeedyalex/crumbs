import { Text, useInput } from 'ink';

/**
 * The Crumbs app. Shows the greeting and stays open until you quit.
 */
export function App() {
  // Listening for keys keeps Crumbs running. Page keys come later.
  useInput(() => {});

  return <Text>Hi, I'm Crumbs</Text>;
}
