import React from "react";

function Background() {
  return (
    <>
      <div sty className="backside fixed top-0 left-0 z-20 w-full h-full  bg-gradient-to-r-from-slate-500 to-slate-800">
            <div className="absolute top-[5%] w-full text-xl text-zinc-500  flex justify-center items-center ">
                 Documents
            </div>
            <h1 className="absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] text-zinc-900 text-[150px] sm:text-[200px] leading-none tracking-tighter font-semibold">
                 Doc.
            </h1>
      </div>
    </>
  );
}

export default Background;