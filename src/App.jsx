import { useState, useEffect } from "react";
import "./App.css";

const INITIAL_NPMS = [
  "253040001",
  "253040002",
  "253040003",
  "253040005",
  "253040006",
  "253040007",
  "253040009",
  "253040010",
  "253040011",
  "253040013",
  "253040018",
  "253040021",
  "253040024",
  "253040026",
  "253040027",
  "253040028",
  "253040032",
  "253040033",
  "253040034",
  "253040035",
  "253040038",
  "253040040",
  "253040042",
  "253040045",
];

// Bank soal berisi 30 potongan kode dan jawabannya
const BANK_SOAL = [
  // Dari contoh gambar/modul
  { snippet: "Alpro.pertemuan1", type: "Package" },
  { snippet: "//penjelasan", type: "Single-line comment" },
  { snippet: "String nrp", type: "Variable" },
  { snippet: "/* penjelasan yang\nPanjang */", type: "Multi-line comment" },
  { snippet: "int panjang", type: "Variable" },
  { snippet: "Float PHI", type: "Konstanta" },
  { snippet: "hitungGaji()", type: "Method" },
  { snippet: "Karyawan", type: "Class" },
  { snippet: "Perpustakaan", type: "Class" },
  { snippet: "hitungLuas()", type: "Method" },

  // Tambahan variasi agar mencapai 30 soal
  { snippet: "class Mahasiswa", type: "Class" },
  { snippet: "daspro.if.unpas", type: "Package" },
  { snippet: "tulisNama()", type: "Method" },
  { snippet: "int NILAI_MAX", type: "Konstanta" },
  { snippet: "String namaMahasiswa", type: "Variable" },
  { snippet: "/* Program Kasir\nVersi 1.0 */", type: "Multi-line comment" },
  { snippet: "// inisialisasi awal", type: "Single-line comment" },
  { snippet: "boolean isLulus", type: "Variable" },
  { snippet: "lihatNilai()", type: "Method" },
  { snippet: "String NAMA_KAMPUS", type: "Konstanta" },
  { snippet: "MataKuliah", type: "Class" },
  { snippet: "com.praktikum.java", type: "Package" },
  { snippet: "double totalBelanja", type: "Variable" },
  { snippet: "nyalakanMesin()", type: "Method" },
  { snippet: "int BATAS_MINIMUM", type: "Konstanta" },
  { snippet: "KendaraanBermotor", type: "Class" },
  { snippet: "// TODO: perbaiki error", type: "Single-line comment" },
  { snippet: "char golonganDarah", type: "Variable" },
  { snippet: "/* Dibuat oleh:\nTim Asisten */", type: "Multi-line comment" },
  { snippet: "cetakLaporan()", type: "Method" },
];

function App() {
  const [availableNpms, setAvailableNpms] = useState(INITIAL_NPMS);
  const [currentSoal, setCurrentSoal] = useState({ snippet: "Tebak Elemen Java", type: "" });
  const [selectedNpm, setSelectedNpm] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  const [displayNpm, setDisplayNpm] = useState("--------");
  const [showAnswer, setShowAnswer] = useState(false);

  // Efek angka mengacak HANYA dari daftar NPM
  useEffect(() => {
    let interval;
    if (isRolling && availableNpms.length > 0) {
      interval = setInterval(() => {
        // Alih-alih angka random sembarangan, kita ambil dari index array yang tersisa
        const randomNpmIndex = Math.floor(Math.random() * availableNpms.length);
        setDisplayNpm(availableNpms[randomNpmIndex]);
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isRolling, availableNpms]);

  const handleRandomize = () => {
    if (availableNpms.length === 0) {
      setCurrentSoal({ snippet: "Semua NPM sudah terpilih!", type: "" });
      setSelectedNpm(null);
      setDisplayNpm("SELESAI");
      setShowAnswer(false);
      return;
    }

    setIsRolling(true);
    setShowAnswer(false); // Sembunyikan jawaban saat mengundi
    setCurrentSoal({ snippet: "Mencari potongan kode...", type: "" });

    setTimeout(() => {
      const randomNpmIndex = Math.floor(Math.random() * availableNpms.length);
      const chosenNpm = availableNpms[randomNpmIndex];
      const randomQuestionIndex = Math.floor(Math.random() * BANK_SOAL.length);
      const chosenSoal = BANK_SOAL[randomQuestionIndex];

      setSelectedNpm(chosenNpm);
      setDisplayNpm(chosenNpm);
      setCurrentSoal(chosenSoal);

      const remainingNpms = availableNpms.filter((_, index) => index !== randomNpmIndex);
      setAvailableNpms(remainingNpms);
      setIsRolling(false);
    }, 800);
  };

  const handleRestart = () => {
    setAvailableNpms(INITIAL_NPMS);
    setCurrentSoal({ snippet: "Tebak Elemen Java", type: "" });
    setSelectedNpm(null);
    setDisplayNpm("--------");
    setIsRolling(false);
    setShowAnswer(false);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <span className="title-text">Quiz Pertemuan 1</span>
          <span className="counter-text">Sisa: {availableNpms.length}</span>
        </div>

        <div className="card-body">
          <div className="npm-box">
            <h1 className={`npm-number ${isRolling ? "rolling" : ""}`}>{selectedNpm || isRolling ? displayNpm : "PILIH NPM"}</h1>
          </div>

          <div className="question-box">
            <pre className="code-snippet">{currentSoal.snippet}</pre>
          </div>

          {/* Menampilkan Jawaban jika tombol Lihat Jawaban ditekan */}
          <div className="answer-box">
            {showAnswer && currentSoal.type && (
              <span className="answer-text">
                Jawaban: <strong>{currentSoal.type}</strong>
              </span>
            )}
          </div>
        </div>

        <div className="card-footer">
          <div className="button-group">
            <button className="btn-primary" onClick={handleRandomize} disabled={isRolling || availableNpms.length === 0}>
              {isRolling ? "Mengundi..." : "Random NPM & Soal"}
            </button>

            <button className="btn-success" onClick={() => setShowAnswer(true)} disabled={isRolling || !currentSoal.type || showAnswer}>
              Lihat Jawaban
            </button>
          </div>

          <button className="btn-secondary" onClick={handleRestart} disabled={isRolling}>
            Restart Sesi
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
