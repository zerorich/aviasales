import React from "react";
import { FaFacebookF, FaInstagram, FaTelegramPlane, FaVk } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 py-10 border-t">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center space-x-2">
            <img
              src="https://habrastorage.org/getpro/moikrug/uploads/company/538/750/434/logo/medium_f885c48ad9828a753367086ac73beaa7.png"
              alt="Aviasales"
              className="w-10 h-10"
            />
            <span className="font-semibold text-lg">Aviasales</span>
          </div>
          <p className="text-sm text-gray-500 mt-1">© 2007–2025</p>

          <div className="flex space-x-3 mt-4">
            <a className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200">
              <FaFacebookF />
            </a>
            <a className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200">
              <FaInstagram />
            </a>
            <a className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200">
              <FaTelegramPlane />
            </a>
            <a className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200">
              <FaVk />
            </a>
          </div>

          <p className="text-sm text-gray-500 mt-4">Юридические документы</p>
        </div>

        <div className="flex flex-col space-y-2">
          <a href="#" className="hover:text-blue-500">
            Об Aviasales
          </a>
          <a href="#" className="hover:text-blue-500">
            Пресс-центр
          </a>
        </div>

        <div className="flex flex-col space-y-2">
          <a href="#" className="hover:text-blue-500">
            Travelpayouts <br />
            <span className="text-sm text-gray-500">Партнёрская программа</span>
          </a>
          <a href="#" className="hover:text-blue-500">
            Медиа Yolovchi <br />
            <span className="text-sm text-gray-500">
              Тревел-медиа Aviasales.uz
            </span>
          </a>
        </div>

        <div>
          <h3 className="flex items-center font-medium space-x-2">
            <span>❤️</span>
            <span>Лайфхаки и билеты</span>
          </h3>
          <input
            type="email"
            placeholder="На какую почту слать письма"
            className="w-full mt-2 p-2 border rounded-lg"
          />
          <div className="mt-4 flex items-center space-x-3">
            <div>
              <p className="font-medium">В приложении тоже удобно</p>
              <p className="text-sm text-gray-500">
                Если цена на билет упадет, сразу пришлем уведомление
              </p>
            </div>
            <div className="w-16 h-16 bg-gray-300 flex items-center justify-center text-xs">
              QR
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
