"use client";
import Image from "next/image";
import Banner from "./components/Banner";
import Search from "./components/search";
import { Typewriter } from 'react-simple-typewriter';

export default function Home() {
  return (

    <div className="w-full min-h-screen bg-[linear-gradient(to_bottom_right,_black,_#003f2f,_black)]">
      <div className="w-full mb-5 h-32 flex flex-col justify-center items-center align-middle space-x-2">
        <h1 className="font-bold text-6xl">Learn2Dev</h1>
        <p className="mt-3">The CS Tutorial Hub</p>
      </div>

      <div className="flex w-full h-full justify-center mt-10">

        <h2 className="text-white text-2xl">
          Search for{' '}
          <span className="text-green-400">
            <Typewriter
              words={['a programming term...', 'Python...', 'Java...', 'React...']}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </h2>

      </div>

        <div className="w-full mt-4 flex justify-center">
          <Search/>

        </div>

        


    </div>
  );
}
