export default function Header() {
    return (
      <header className="w-[1440px] mx-auto flex items-center justify-between py-3 px-6 bg-[#0079FF] text-white">
        <div className="flex items-center gap-2">
          <img
            src="/logo.svg"
            alt="aviasales"
            className="h-6"
          />
          <span className="text-lg font-semibold">aviasales</span>
        </div>
  
        <nav className="flex items-center gap-8 text-sm">
          <a href="#">Профиль</a>
          <a href="#">Уведомл.</a>
          <a href="#">Поддержка</a>
          <a href="#">UZS · RU</a>
        </nav>
      </header>
    );
  }
  