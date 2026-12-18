import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { BottomNav } from './components/BottomNav'
import { HomeScreen } from './screens/HomeScreen'
import { ListenScreen } from './screens/ListenScreen'
import { ProgressScreen } from './screens/ProgressScreen'
import { SettingsScreen } from './screens/SettingsScreen'
import { SpeakScreen } from './screens/SpeakScreen'
import { VocabScreen } from './screens/VocabScreen'

export function AppRoutes() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/vocabulario" element={<VocabScreen />} />
        <Route path="/hablar" element={<SpeakScreen />} />
        <Route path="/escucha" element={<ListenScreen />} />
        <Route path="/progreso" element={<ProgressScreen />} />
        <Route path="/ajustes" element={<SettingsScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <BottomNav />
    </div>
  )
}

// Hash routing works on any static host (GitHub Pages included) without server rewrites.
export default function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  )
}
