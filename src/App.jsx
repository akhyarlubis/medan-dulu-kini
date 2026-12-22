import { Component } from 'react'
import { useRute } from './lib/rute.js'
import { PenyediaBahasa, PilihBahasa, useBahasa } from './lib/bahasa.jsx'
import Beranda from './pages/Beranda.jsx'
import Situs from './pages/Situs.jsx'
import Kamera from './pages/Kamera.jsx'
import Tentang from './pages/Tentang.jsx'
import Demo from './pages/Demo.jsx'

function LayarGalat({ onKembali }) {
  const { t } = useBahasa()
  return (
    <main className="isi">
      <h1>{t('galat.judul')}</h1>
      <p>{t('galat.isi')}</p>
      <p>
        <a className="tombol" href="#/" onClick={onKembali}>
          {t('galat.kembali')}
        </a>
      </p>
    </main>
  )
}

class PenangkapGalat extends Component {
  constructor(props) {
    super(props)
    this.state = { galat: null }
  }
  static getDerivedStateFromError(galat) {
    return { galat }
  }
  componentDidCatch(galat, info) {
    console.error('Galat tak terduga:', galat, info)
  }
  render() {
    if (this.state.galat) return <LayarGalat onKembali={() => this.setState({ galat: null })} />
    return this.props.children
  }
}

// Logo: bingkai foto terbelah dua, kiri sepia (dulu), kanan garis (kini).
export function TandaLogo({ ukuran = 28 }) {
  return (
    <svg width={ukuran} height={ukuran} viewBox="0 0 32 32" aria-hidden="true" className="tanda-logo">
      <rect x="2" y="5" width="28" height="22" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M3 6h13v20H4a1 1 0 0 1-1-1z" fill="#c8a26b" />
      <path d="M5 22l4-6 3 3 4-5" fill="none" stroke="#2b2118" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M17 22l3-5 3 3 3-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="16" y1="3" x2="16" y2="29" stroke="#c8a26b" strokeWidth="2" />
    </svg>
  )
}

function Kepala() {
  const { t } = useBahasa()
  return (
    <header className="kepala">
      <a href="#/" className="logo" aria-label="Medan Dulu & Kini">
        <TandaLogo />
        <span className="logo-teks">
          Medan <span className="logo-dulu">Dulu</span> &amp; <span className="logo-kini">Kini</span>
        </span>
      </a>
      <nav className="nav">
        <a href="#/tentang">{t('nav.tentang')}</a>
        <PilihBahasa />
      </nav>
    </header>
  )
}

function Isi() {
  const rute = useRute()
  const { t } = useBahasa()
  let isi
  if (rute.halaman === 'beranda') isi = <Beranda />
  else if (rute.halaman === 'situs') isi = <Situs id={rute.id} />
  else if (rute.halaman === 'kamera') isi = <Kamera id={rute.id} demo={!!rute.demo} />
  else if (rute.halaman === 'demo') isi = <Demo />
  else if (rute.halaman === 'tentang') isi = <Tentang />
  else
    isi = (
      <main className="isi">
        <h1>{t('galat.404')}</h1>
        <p>
          <a className="tombol" href="#/">
            {t('situs.lihatSemua')}
          </a>
        </p>
      </main>
    )

  return (
    <PenangkapGalat key={rute.halaman + (rute.id || '') + (rute.demo ? '-demo' : '')}>
      {rute.halaman !== 'kamera' && <Kepala />}
      {isi}
    </PenangkapGalat>
  )
}

export default function App() {
  return (
    <PenyediaBahasa>
      <Isi />
    </PenyediaBahasa>
  )
}
