/**
 * @copyright 2026 Akshat Mishra
 * @license Apache-2.0
 */


/**
 * Components 
 */
import { ThemeProvider } from "@/components/ThemeProvider";
import { TopAppBar } from "@/components/TopAppBar";
export const App = () => {
  return (
    <ThemeProvider>
      <TopAppBar />
    </ThemeProvider>
  )
}