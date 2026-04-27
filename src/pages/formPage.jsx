import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";

export default function FormPage({ goBack }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm();

  const selectedType = watch("ticketType");

  const validatePassword = (value) => {
    const regex = /^(?=.*[0-9])(?=.*[!@#$%^&*])/;
    return (
      (value.length >= 8 && regex.test(value)) ||
      "Password harus 8+ karakter, mengandung angka & simbol"
    );
  };

  const onSubmit = (data) => {
    console.log("Erica Lutvianingrum - Hamemayu Loka", data);
    setIsSubmitted(true);
    reset();
  };

  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => setIsSubmitted(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-4xl p-8 rounded-2xl shadow">

        <button onClick={goBack} className="mb-4 text-sm underline">
          ← Kembali
        </button>

        <h1 className="text-2xl font-bold text-center text-[#1B1A55]">
          Form Pendaftaran
        </h1>
        <p className="text-center text-gray-500 text-sm mb-6">
          Lomba Business Plan Mahasiswa
        </p>

        {isSubmitted && (
          <div className="bg-green-100 text-green-600 p-3 rounded mb-6 text-center">
            Registrasi Berhasil, Erica Lutvianingrum - Hamemayu Loka!
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-4">

          {/* Nama */}
          <div>
            <label className="text-sm font-medium">Nama Lengkap</label>
            <input
              className="w-full mt-1 p-2 border rounded"
              {...register("fullName", {
                required: "Nama lengkap wajib diisi",
              })}
            />
            <p className="text-red-500 text-xs min-h-[16px]">
              {errors.fullName?.message}
            </p>
          </div>

          {/* User */}
          <div>
            <label className="text-sm font-medium">
              Username / ID Peserta
            </label>
            <input
              className="w-full mt-1 p-2 border rounded"
              {...register("username", {
                required: "Username wajib diisi",
                minLength: { value: 6, message: "Minimal 6 karakter" },
                maxLength: { value: 20, message: "Maksimal 20 karakter" },
              })}
            />
            <p className="text-red-500 text-xs min-h-[16px]">
              {errors.username?.message}
            </p>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              className="w-full mt-1 p-2 border rounded"
              {...register("email", {
                required: "Email wajib diisi",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Format email tidak valid",
                },
              })}
            />
            <p className="text-red-500 text-xs min-h-[16px]">
              {errors.email?.message}
            </p>
          </div>

          {/* Pass */}
          <div>
            <label className="text-sm font-medium">Password</label>
            <input
              type="password"
              className="w-full mt-1 p-2 border rounded"
              placeholder="Untuk cek status lomba"
              {...register("password", {
                required: "Password wajib diisi",
                validate: validatePassword,
              })}
            />
            <p className="text-red-500 text-xs min-h-[16px]">
              {errors.password?.message}
            </p>
          </div>

          {/* No Telp */}
          <div>
            <label className="text-sm font-medium">Nomor WhatsApp</label>
            <input
              className="w-full mt-1 p-2 border rounded"
              placeholder="contoh: 08123456789"
              {...register("phoneNumber", {
                required: "Nomor telepon wajib diisi",
                pattern: {
                  value: /^[0-9]+$/,
                  message: "Hanya boleh angka",
                },
                minLength: {
                  value: 10,
                  message: "Minimal 10 digit",
                },
              })}
            />
            <p className="text-red-500 text-xs min-h-[16px]">
              {errors.phoneNumber?.message}
            </p>
          </div>

          {/* Umur */}
          <div>
            <label className="text-sm font-medium">Umur</label>
            <input
              type="number"
              className="w-full mt-1 p-2 border rounded"
              {...register("age", {
                required: "Peserta harus berusia antara 18-100 tahun",
                min: {
                  value: 18,
                  message: "Peserta harus berusia antara 18-100 tahun",
                },
                max: {
                  value: 100,
                  message: "Peserta harus berusia antara 18-100 tahun",
                },
              })}
            />
            <p className="text-red-500 text-xs min-h-[16px]">
              {errors.age?.message}
            </p>
          </div>

          {/* Pilihan Pernah Ikut Lomba/Tidak */}
          <div>
            <label className="text-sm font-medium">
              Pengalaman Mengikuti Lomba
            </label>
            <select
              className="w-full mt-1 p-2 border rounded"
              {...register("experience", {
                required: "Pilih pengalaman lomba",
              })}
            >
              <option value="">Pilih</option>
              <option>Pernah ikut lomba</option>
              <option>Belum pernah</option>
            </select>
            <p className="text-red-500 text-xs min-h-[16px]">
              {errors.experience?.message}
            </p>
          </div>

          {/* Pilihan Tipe Tiket */}
          <div>
            <label className="text-sm font-medium">Tipe Tiket</label>
            <select
              className="w-full mt-1 p-2 border rounded"
              {...register("ticketType", {
                required: "Anda harus memilih tipe tiket",
              })}
            >
              <option value="">Pilih</option>
              <option value="individu">Individu (1 orang)</option>
              <option value="tim">Tim (2-3 orang)</option>
            </select>
            <p className="text-red-500 text-xs min-h-[16px]">
              {errors.ticketType?.message}
            </p>
          </div>

          {/* Team Member */}
          {selectedType === "tim" && (
            <div className="md:col-span-2">
              <label className="text-sm font-medium">
                Nama Anggota Tim
              </label>

              <input
                className="w-full mt-1 p-2 border rounded mb-2"
                placeholder="Anggota 1"
                {...register("member1", {
                  required: "Minimal 1 anggota wajib diisi",
                })}
              />

              <input
                className="w-full p-2 border rounded"
                placeholder="Anggota 2 (opsional)"
                {...register("member2")}
              />

              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.member1?.message}
              </p>
            </div>
          )}

          {/* URL */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Link Proposal 
            </label>
            <input
              className="w-full mt-1 p-2 border rounded"
              {...register("websiteUrl", {
                pattern: {
                  value: /^https?:\/\/[^\s$.?#].[^\s]*$/,
                  message: "Format URL tidak valid",
                },
              })}
            />
            <p className="text-red-500 text-xs min-h-[16px]">
              {errors.websiteUrl?.message}
            </p>
          </div>

          {/* Desc */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Deskripsi Ide Startup
            </label>
            <textarea
              className="w-full mt-1 p-2 border rounded"
              rows="3"
              {...register("startupIdea", {
                required: "Deskripsi ide wajib diisi",
              })}
            />
            <p className="text-red-500 text-xs min-h-[16px]">
              {errors.startupIdea?.message}
            </p>
          </div>

          {/* Terms */}
          <div className="md:col-span-2">
            <label className="text-sm">
              <input
                type="checkbox"
                {...register("agreeToTerms", {
                  required: "Anda harus menyetujui syarat",
                })}
              />{" "}
              Saya menyetujui{" "}
              <span
                onClick={() => setShowTerms(true)}
                className="text-[#535C91] underline cursor-pointer"
              >
                syarat & ketentuan
              </span>
            </label>

            <p className="text-red-500 text-xs min-h-[16px]">
              {errors.agreeToTerms?.message}
            </p>
          </div>

          <div className="md:col-span-2">
            <button className="w-full bg-[#535C91] text-white py-2 rounded hover:bg-[#9290C3]">
              Submit Pendaftaran
            </button>
          </div>

        </form>

        {/* Modal */}
        {showTerms && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg max-w-md">
              <h2 className="font-bold mb-3">Syarat & Ketentuan</h2>
              <p className="text-sm text-gray-600 mb-4">
                - Merupakan mahasiswa aktif <br />
                - Individu atau tim (maks 3 orang) <br />
                - Proposal harus original, belum pernah dilombakan <br />
                - Keputusan juri mutlak, tidak dapat diubah  
              </p>
              <button
                onClick={() => setShowTerms(false)}
                className="bg-[#535C91] text-white px-4 py-2 rounded"
              >
                Tutup
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}