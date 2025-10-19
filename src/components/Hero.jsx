import React from "react";
import { Frame03 } from "../assets/images";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 py-16 bg-gradient-to-b from-white via-[#f7f3fb] to-white">
      
      {/* Text Content */}
      <div className="max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 text-gray-900">
          Organize. Share. Collaborate.
        </h1>
        <p className="text-gray-600 mb-6 text-base md:text-lg">
         
        </p>


        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="flex -space-x-3">
            <img
              src="https://i.pravatar.cc/100?img=1"
              alt=""
              className="w-10 h-10 rounded-full border-2 border-white"
            />
            <img
              src="https://i.pravatar.cc/100?img=2"
              alt=""
              className="w-10 h-10 rounded-full border-2 border-white"
            />
            <img
              src="https://i.pravatar.cc/100?img=3"
              alt=""
              className="w-10 h-10 rounded-full border-2 border-white"
            />
          </div>
          <div className="text-sm text-gray-600 mt-2 sm:mt-0">
            Used by <strong>120k+</strong> users — <strong>300M+</strong> photos stored
          </div>
        </div>
      </div>

      {/* Image Below Text */}
      <div className="mt-12 w-full flex justify-center">
        <img
          src={Frame03}
          alt="App mockup"
          className="w-full max-w-3xl rounded-2xl shadow-xl"
        />
      </div>
    </section>
  );
}
