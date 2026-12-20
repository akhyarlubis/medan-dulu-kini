import { Component } from 'react'
import { useRute } from './lib/rute.js'
import Beranda from './pages/Beranda.jsx'
import Situs from './pages/Situs.jsx'
import Kamera from './pages/Kamera.jsx'
import Tentang from './pages/Tentang.jsx'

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
    if (this.state.galat) {
      return (
        <main className="isi">
          <h1>Ada yang tidak beres</h1>
          <p>Halaman ini gagal dimuat. Coba muat ulang, atau kembali ke beranda.</p>
          <p>
            <a className="tombol" href="#/" onClick={() => this.setState({ galat: null })}>
              Kembali ke beranda
            </a>
          </p>
        </main>
      )
    }
    return this.props.children
  }
}

function Kepala({ ringkas }) {
  return (
    <header className={`kepala ${ringkas ? 'kepala-ringkas' : ''}`}>
      <a href="#/" className="logo">
        Medan <span>Dulu</span> &amp; <span>Kini</span>
      </a>
      <nav>
        <a href="#/tentang">Tentang</a>
      </nav>
    </header>
  )
}

export default function App() {
  const rute = useRute()
  let isi
  if (rute.halaman === 'beranda') isi = <Beranda />
  else if (rute.halaman === 'situs') isi = <Situs id={rute.id} />
  else if (rute.halaman === 'kamera') isi = <Kamera id={rute.id} />
  else if (rute.halaman === 'tentang') isi = <Tentang />
  else
    isi = (
      <main className="isi">
        <h1>Halaman tidak ditemukan</h1>
        <p>
          <a className="tombol" href="#/">Lihat semua situs</a>
        </p>
      </main>
    )

  return (
    <PenangkapGalat key={rute.halaman + (rute.id || '')}>
      {rute.halaman !== 'kamera' && <Kepala />}
      {isi}
    </PenangkapGalat>
  )
}
