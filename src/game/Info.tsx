import { useState } from 'react'
import Modal from '../Modal'
import { clearSave } from './clearSave'

export default function Info({ reset = false }: { reset?: boolean }) {
  const [confirm, setConfirm] = useState(false)
  const [failed, setFailed] = useState(false)
  return <>
    <nav className="info-links" aria-label="Game information">
      <a href="/privacy.html" target="_blank" rel="noopener">Privacy</a>
      <a href="/accessibility.html" target="_blank" rel="noopener">Accessibility</a>
      <a href="/terms.html" target="_blank" rel="noopener">Terms</a>
    </nav>
    {reset && <button className="erase-save" onClick={() => setConfirm(true)}>Erase game data…</button>}
    {confirm && <Modal className="overlay" label="Erase saved game?" close={() => setConfirm(false)}>
      <div className="card">
        <h2>Erase saved game?</h2>
        <p>This permanently clears your restaurant, host, progress, coins, rewards and settings in this browser. Close other Bentopia tabs first.</p>
        {failed && <p role="alert">Couldn’t clear all data. Clear site data in browser settings.</p>}
        <div className="actions">
          <button className="btn primary" onClick={() => setConfirm(false)}>Keep my save</button>
          <button className="btn ghost" onClick={() => {
            try { clearSave(localStorage); location.reload() } catch { setFailed(true) }
          }}>Erase game data</button>
        </div>
      </div>
    </Modal>}
  </>
}
