export default function Hero() {
    return (
      <section className="w-[1440px] mx-auto text-center bg-[#0079FF] text-white py-12">
        <h1 className="text-3xl font-bold mb-10">
          Тут покупают дешёвые авиабилеты
        </h1>
  
        <div className="flex justify-center gap-8 mb-6">
          <button className="flex flex-col items-center gap-1">
            <span className="text-xl">✈️</span>
            <span className="text-sm">Авиабилеты</span>
          </button>
          <button className="text-sm">Отели</button>
          <button className="text-sm">Улу-бугу</button>
          <button className="text-sm">Избранное</button>
        </div>
  
        <div className="bg-white rounded-lg shadow-md w-[960px] mx-auto flex items-center overflow-hidden">
          <input
            type="text"
            placeholder="Ташкент"
            className="px-4 py-4 border-r outline-none w-1/4 text-black"
          />
          <input
            type="text"
            placeholder="Куда"
            className="px-4 py-4 border-r outline-none w-1/4 text-black"
          />
          <input
            type="text"
            placeholder="Когда"
            className="px-4 py-4 border-r outline-none w-1/4 text-black"
          />
          <input
            type="text"
            placeholder="1 пассажир · Эконом"
            className="px-4 py-4 outline-none w-1/4 text-black"
          />
          <button className="bg-[#FF5722] text-white px-6 py-4 font-semibold">
            Найти билеты
          </button>
        </div>
  
        <div className="mt-4 flex items-center justify-between w-[960px] mx-auto text-xs text-white/90">
          <a href="#"> Составить сложный маршрут</a>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" defaultChecked className="accent-white" />
            <span>Открыть Booking.com в новой вкладке</span>
          </label>
        </div>
      </section>
    );
  }
  