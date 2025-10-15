// src/pages/Home.jsx
import React from "react";

export default function Home(){
  return (
    <section style={{ maxWidth: 900, margin: "1rem auto" }}>
      <h1>Profil Perusahaan</h1>
      <div style={{ display:"flex", gap: "1rem", alignItems: "center" }}>
        <img
          src="https://via.placeholder.com/240x140.png?text=Company+Logo"
          alt="Company"
          style={{ width: 240, height: 140, objectFit: "cover", borderRadius:8 }}
        />
        <div>
          <h2>Nama Perusahaan</h2>
          <p>
            Ini deskripsi singkat mengenai perusahaan. Menjelaskan visi, misi,
            produk/jasa, dan informasi singkat lainnya. Kamu bisa ganti teks ini
            sesuai kebutuhan.
          </p>
        </div>
      </div>
    </section>
  );
}
