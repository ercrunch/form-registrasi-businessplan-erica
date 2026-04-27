export default function LandingPage({ goToForm }) {
  return (
    <div className="bg-[#F9FAFB] text-gray-800">

      {/* Hero Section */}
      <section className="min-h-screen flex items-center bg-gradient-to-br from-[#1B1A55] via-[#535C91] to-[#9290C3] text-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

          <div>
            <span className="bg-white/20 px-3 py-1 text-sm rounded-full">
              Deadline: 30 Mei 2026
            </span>

            <h1 className="text-4xl font-bold mt-4 mb-4">
              Lomba Business Plan Mahasiswa 👥
            </h1>

            <p className="text-white/80 mb-6">
              Wujudkan ide bisnismu dan raih peluang menjadi startup masa depan.
            </p>

            <button
              onClick={goToForm}
              className="bg-white text-[#1B1A55] hover:bg-gray-200 px-6 py-3 rounded-lg font-semibold transition"
            >
              Daftar Sekarang
            </button>
          </div>

          <div>
            <img
              src="/img-plan.jpg"
              className="rounded-xl shadow-lg hover:scale-105 transition duration-300"
            />
          </div>

        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-[#EEF0FA]">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-4 text-[#1B1A55]">
            Tentang Lomba
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Lomba Business Plan Mahasiswa adalah kompetisi untuk mengembangkan
            ide bisnis inovatif yang berpotensi menjadi startup di masa depan. Peserta akan
            mendapatkan pengalaman pitching serta kesempatan bertemu mentor
            dan investor profesional.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition">
            <h3 className="font-bold mb-2 text-[#535C91]">💡 Inovation</h3>
            <p className="text-gray-600 text-sm">
              Kembangkan ide kreatif menjadi solusi nyata.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition">
            <h3 className="font-bold mb-2 text-[#535C91]">🤝 Networking</h3>
            <p className="text-gray-600 text-sm">
              Potensi terhubung dengan mentor & investor.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition">
            <h3 className="font-bold mb-2 text-[#535C91]">🏆 Reward</h3>
            <p className="text-gray-600 text-sm">
              Raih hadiah & peluang inkubasi startup.
            </p>
          </div>

        </div>
      </section>

      {/* Button */}
      <section className="py-20 text-center bg-[#EEF0FA]">
        <h2 className="text-3xl font-bold mb-4 text-[#1B1A55]">
          Siap Jadi Innovator?
        </h2>

        <button
          onClick={goToForm}
          className="bg-[#535C91] hover:bg-[#9290C3] text-white px-6 py-3 rounded-lg transition"
        >
          Daftar Sekarang
        </button>
      </section>

    </div>
  );
}