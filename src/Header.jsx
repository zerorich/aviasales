import React, { useState } from "react";

export default function Header() {
  const [activeTab, setActiveTab] = useState("aviabileti");

  return (
    <header className="bg-[#0077ff] text-white">
      {/* Top bar */}
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="h-8 w-8 fill-white"
          >
            <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0 10c3.31 0 6-2.69 6-6h-2a4 4 0 1 1-8 0H6c0 3.31 2.69 6 6 6z" />
          </svg>
          <span className="font-bold text-lg">aviasales</span>
        </div>

        {/* Right links */}
        <div className="flex items-center gap-6 text-sm">
          <a href="#" className="flex items-center gap-1 hover:opacity-80">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-white" viewBox="0 0 24 24">
              <path d="M12 12c2.67 0 8 1.34 8 4v2H4v-2c0-2.66 5.33-4 8-4zm0-2a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>
            </svg>
            Профиль
          </a>
          <a href="#" className="flex items-center gap-1 hover:opacity-80">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-white" viewBox="0 0 24 24">
              <path d="M19 2H5c-1.1 0-2 .9-2 2v16l7-3 7 3 7-3V4c0-1.1-.9-2-2-2z"/>
            </svg>
            Yo'lovchi
          </a>
          <a href="#" className="flex items-center gap-1 hover:opacity-80">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-white" viewBox="0 0 24 24">
              <path d="M12 1a11 11 0 0 0-11 11h2a9 9 0 1 1 9 9v2a11 11 0 0 0 0-22z"/>
            </svg>
            Поддержка
          </a>
          <a href="#" className="flex items-center gap-1 hover:opacity-80">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-white" viewBox="0 0 24 24">
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8a8 8 0 0 1 0 16z"/>
            </svg>
            UZS · RU
          </a>
        </div>
      </div>

      {/* Title */}
      <div className="text-center py-6 px-4">
        <h1 className="text-3xl md:text-4xl font-extrabold leading-snug">
          Дешёвые авиабилеты авиакомпании Uzbekistan Airways
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex justify-center">
        <div className="flex bg-[#0066dd] rounded-2xl overflow-hidden">
          <button
            onClick={() => setActiveTab("aviabileti")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold ${
              activeTab === "aviabileti"
                ? "bg-white text-black shadow"
                : "hover:bg-[#0055bb] transition"
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${activeTab === "aviabileti" ? "fill-black" : "fill-white"}`} viewBox="0 0 24 24">
              <path d="M2.5 19l19.5-7L2.5 5v5l12 2-12 2v5z"/>
            </svg>
            Авиабилеты
          </button>

          <button
            onClick={() => setActiveTab("oteli")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold ${
              activeTab === "oteli"
                ? "bg-white text-black shadow"
                : "hover:bg-[#0055bb] transition"
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${activeTab === "oteli" ? "fill-black" : "fill-white"}`} viewBox="0 0 24 24">
              <path d="M21 10V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3H1v11h2v-2h18v2h2V10h-2zM7 7h10v3H7V7zm12 11H5v-7h14v7z"/>
            </svg>
            Отели
          </button>

          <button
            onClick={() => setActiveTab("uyo")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold ${
              activeTab === "uyo"
                ? "bg-white text-black shadow"
                : "hover:bg-[#0055bb] transition"
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${activeTab === "uyo" ? "fill-black" : "fill-white"}`} viewBox="0 0 24 24">
              <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm-6-5h12l2 4h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h2l2-4z"/>
            </svg>
            Uyo-buyo
          </button>

          <button
            onClick={() => setActiveTab("izbrannoe")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold ${
              activeTab === "izbrannoe"
                ? "bg-white text-black shadow"
                : "hover:bg-[#0055bb] transition"
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${activeTab === "izbrannoe" ? "fill-black" : "fill-white"}`} viewBox="0 0 24 24">
              <path d="M12 21s-6-4.35-10-9a6 6 0 0 1 9-8l1 1 1-1a6 6 0 0 1 9 8c-4 4.65-10 9-10 9z"/>
            </svg>
            Избранное
          </button>
        </div>
      </div>

      {/* Search form */}
      <div className="flex justify-center mt-6">
        <form className="flex bg-white text-black rounded-xl shadow overflow-hidden max-w-6xl w-full mx-4">
          <input
            type="text"
            placeholder="Ташкент"
            className="flex-1 px-4 py-3 outline-none border-r"
          />
          <input
            type="text"
            placeholder="Куда"
            className="flex-1 px-4 py-3 outline-none border-r"
          />
          <input
            type="text"
            placeholder="Когда"
            className="flex-1 px-4 py-3 outline-none border-r"
          />
          <input
            type="text"
            placeholder="Обратно"
            className="flex-1 px-4 py-3 outline-none border-r"
          />
          <select className="px-4 py-3 outline-none border-r">
            <option>1 пассажир, Эконом</option>
            <option>2 пассажир, Эконом</option>
            <option>1 пассажир, Бизнес</option>
          </select>
          <button className="bg-[#ff6d00] text-white px-6 font-semibold">
            Найти билеты
          </button>
        </form>
      </div>

      {/* Extra link */}
      <div className="text-center mt-2 text-sm opacity-80">
        <a href="#" className="flex justify-center items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-white" viewBox="0 0 24 24">
            <path d="M12 2L15 8h7l-5.5 4 2 7-6-4.5L6 19l2-7-5.5-4H10z" />
          </svg>
          Составить сложный маршрут
        </a>
      </div>
    </header>
  );
}
