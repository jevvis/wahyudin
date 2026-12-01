'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const palette = ['bg-red-600', 'bg-blue-600', 'bg-rose-600', 'bg-indigo-600', 'bg-cyan-700', 'bg-purple-600', 'bg-amber-600', 'bg-rose-700']
const colorFor = (tech: string) => palette[tech.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length]

const projects = [
  {
    number: '01',
    title: { id: "Leader Inventory", en: "Inventory Leader" },
    description: { id: "Mengelola gudang produk jadi serta stock opname dan pemantauan area bahan baku; menyusun lembar kerja Google Sheets pendukung.", en: "Manages the finished goods warehouse plus stock opname and raw material area monitoring; put together supporting Google Sheets worksheets." },
    framework: "PT PUREO KOSMETIK MASINDO, JUNI 2026 — SEKARANG",
    techStack: ["WMS", "Google Sheets"],
  },
  {
    number: '02',
    title: { id: "Staff Inventory", en: "Inventory Staff" },
    description: { id: "Mencatat transaksi harian di WMS, membuat laporan stok mingguan dan bulanan, serta memantau buffer stock.", en: "Recorded daily WMS transactions, prepared weekly and monthly stock reports, and monitored buffer stock." },
    framework: "PT PUREO KOSMETIK MASINDO, MEI 2025 — MEI 2026",
    techStack: ["Inventory", "Buffer Stock"],
  },
  {
    number: '03',
    title: { id: "Leader Produksi", en: "Production Leader" },
    description: { id: "Memimpin tim produksi sekitar 17 orang, mengatur jadwal shift, dan mengawasi alur bahan baku sampai hasil produksi.", en: "Led a production team of about 17, arranged shift schedules, and supervised the flow from raw materials to output." },
    framework: "PT GUDANG KITA, NOVEMBER 2023 — NOVEMBER 2024",
    techStack: ["Leadership", "Control"],
  },
  {
    number: '04',
    title: { id: "Supervisor", en: "Supervisor" },
    description: { id: "Memimpin sekitar 8 anggota tim serta mengatur stok dan distribusi bahan pokok; dipromosikan setelah 10 bulan.", en: "Led about 8 team members and managed staple goods stock and distribution; promoted after 10 months." },
    framework: "PT JAVA ROYAL ICE, JANUARI — OKTOBER 2023",
    techStack: ["Supervisor", "Stock"],
  },
  {
    number: '05',
    title: { id: "Operator Mesin", en: "Machine Operator" },
    description: { id: "Mengoperasikan mesin produksi sesuai SOP dan K3, serta melakukan pengecekan dan perawatan ringan.", en: "Operated production machines following SOPs and OHS rules, with routine checks and light maintenance." },
    framework: "PT JAVA ROYAL ICE, MARET — DESEMBER 2022",
    techStack: ["Machine", "Maintenance"],
  },
  {
    number: '06',
    title: { id: "Curing Operator", en: "Curing Operator" },
    description: { id: "Mengoperasikan mesin curing mold dan menyetel ulang pengaturan mengikuti tipe ban.", en: "Operated curing mold machines and readjusted settings to the tire type." },
    framework: "MAXXIS INTERNATIONAL, FEBRUARI 2021 — FEBRUARI 2022",
    techStack: ["Curing", "Production"],
  },
  {
    number: '07',
    title: { id: "Quality Control", en: "Quality Control" },
    description: { id: "Memeriksa armada, dokumen muatan, dan kondisi barang, serta memisahkan barang NG sejak awal.", en: "Inspected trucks, cargo documents, and goods condition, and separated NG goods early." },
    framework: "PT DHL SUPPLY CHAIN, MARET 2020 — JANUARI 2021",
    techStack: ["QC", "Warehouse"],
  },
  {
    number: '08',
    title: { id: "Sales Agent", en: "Sales Agent" },
    description: { id: "Memasarkan kredit sepeda motor, rutin 25 — 30 unit per bulan.", en: "Marketed motorcycle credit, regularly 25 — 30 units per month." },
    framework: "HOME CREDIT INDONESIA, SEPTEMBER 2019 — JANUARI 2020",
    techStack: ["Sales"],
  },
  {
    number: '09',
    title: { id: "Operator Produksi", en: "Production Operator" },
    description: { id: "Merakit komponen shockbreaker dengan target 100%, meraih lisensi S-Proses, dan mengajukan saran perbaikan area kerja.", en: "Assembled shock absorber components at 100% of target, earned the S-Proses license, and proposed work-area improvements." },
    framework: "PT KAYABA INDONESIA, APRIL 2017 — APRIL 2019",
    techStack: ["Assembly", "S-Proses"],
  },
  {
    number: '10',
    title: { id: "Quality Control (Magang)", en: "Quality Control (Internship)" },
    description: { id: "Memeriksa kualitas dari proses produksi hingga barang jadi dan menelusuri temuan penyimpangan.", en: "Checked quality from production to finished goods and traced deviation findings." },
    framework: "PT TEMPO SCAN PACIFIC TBK, JUNI 2016 — JANUARI 2017",
    techStack: ["QC", "Defect"],
  },
]

export default function ProjectList() {
  const { lang } = useLanguage()
  const en = lang === 'en'

  return (
    <section id="technical" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-3">{en ? 'WORK PORTFOLIO' : 'PORTOFOLIO KERJA'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">{en ? 'Warehouse, Production & Quality Experience' : 'Pengalaman Gudang, Produksi & Mutu'}</h2>
          <p className="text-[var(--muted)] text-sm max-w-lg">
            {en
              ? 'A record of work from 2016 to the present across warehousing, inventory control, production, quality control, and sales.'
              : 'Rekam jejak kerja dari 2016 hingga sekarang di bidang pergudangan, inventory control, produksi, quality control, dan penjualan.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--card-border)]">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group flex items-start gap-4 md:gap-8 py-6 hover:bg-[var(--card-bg)] hover:px-4 rounded-lg transition-all duration-300"
            >
              <span className="text-[var(--muted)] text-sm font-semibold mt-1 shrink-0 w-8 font-sans">{project.number}</span>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base mb-1">{project.title[lang]}</h3>
                <p className="text-[var(--muted)] text-sm mb-2 leading-relaxed">{project.description[lang]}</p>
                <p className="text-[var(--muted)] text-xs tracking-wider uppercase mb-3 font-semibold">{project.framework}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className={`px-2.5 py-1 rounded-md text-white text-[10px] font-semibold tracking-wide ${colorFor(tech)}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors mt-1 shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12l5 5l10 -10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
