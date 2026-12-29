import { useDispatch, useSelector } from 'react-redux'
import { selectSettings, updateSettings } from './settingsSlice'

const LATENCIES = [0, 400, 1500, 3000]
const SEARCH_DELAYS = [0, 300, 600]

export function SettingsPage() {
  const settings = useSelector(selectSettings)
  const dispatch = useDispatch()
  const set = (patch) => dispatch(updateSettings(patch))

  return (
    <section>
      <h2>Settings</h2>
      <div className="panel form">
        <fieldset>
          <legend>Theme</legend>
          {['light', 'dark'].map((theme) => (
            <label key={theme} className="inline">
              <input type="radio" name="theme" checked={settings.theme === theme} onChange={() => set({ theme })} /> {theme}
            </label>
          ))}
        </fieldset>
        <label>
          Mock API latency
          <select value={settings.latency} onChange={(e) => set({ latency: Number(e.target.value) })}>
            {LATENCIES.map((ms) => (
              <option key={ms} value={ms}>
                {ms} ms
              </option>
            ))}
          </select>
        </label>
        <label>
          Search delay (debounce)
          <select value={settings.searchDelay} onChange={(e) => set({ searchDelay: Number(e.target.value) })}>
            {SEARCH_DELAYS.map((ms) => (
              <option key={ms} value={ms}>
                {ms} ms
              </option>
            ))}
          </select>
        </label>
        <label className="inline">
          <input type="checkbox" checked={settings.simulateErrors} onChange={(e) => set({ simulateErrors: e.target.checked })} />
          Simulate API errors (every request except sign-in returns HTTP 500)
        </label>
        <p className="hint">Settings are kept in the Redux store and saved to localStorage. The API client reads them on every request.</p>
      </div>
    </section>
  )
}
