export const Abouth = () => {
  return (
    <div id="ab" className=" mt-40  flex flex-col w-{100%} h-490 items-center ">
      <div className="w-5xl h-65 ">
        <h1 className="text-4xl">My Name</h1>
        <div className=" mt-10 w-45 h-0.5 bg-white"></div>
        <p className="text-[#757575] mt-6 ">
          Some text about me. Some text about me. I am lorem ipsum consectetur
          adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
          ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute
          irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
          fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident,
          sunt in culpa qui officia deserunt mollit anim id est laborum
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
          exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
      </div>
      <div className="w-5xl h-90  flex flex-col ">
        <h1 className="text-3xl">My Skills</h1>
        <p className=" mt-5 text-xl  text-[#757575]">Photography</p>
        <div class=" w-5xl h-10 bg-[linear-gradient(to_right,_#616161_90%,_#FFFFFF_10%)]"></div>
        <p className=" text-xl text-[#757575] mt-8">Web Desgin</p>
        <div className=" w-5xl h-10 bg-[linear-gradient(to_right,_#616161_80%,_#FFFFFF_20%)]"></div>
        <p className=" mt-5  text-xl text-[rgb(117,117,117)]">Photoshop</p>
        <div className="  w-5xl h-10 bg-[linear-gradient(to_right,_#616161_70%,_#FFFFFF_30%)]"></div>
      </div>
      <div className="w-5xl h-40 flex  justify-around items-center bg-white">
        <div className="text-black flex justify-center items-center flex-col">
          {" "}
          <span className="text-xl">11+</span>{" "}
          <p className="text-xl">Partners</p>
        </div>
        <div className="text-black flex justify-center items-center flex-col">
          {" "}
          <span className="text-xl">55+</span>{" "}
          <p className="text-xl">Projects Done</p>
        </div>
        <div className="text-black flex justify-center items-center flex-col">
          {" "}
          <span className="text-xl">89+</span>{" "}
          <p className="text-xl">Happy Clients</p>
        </div>
        <div className="text-black flex justify-center items-center flex-col">
          {" "}
          <span className="text-xl">150+</span>{" "}
          <p className="text-xl">Meetings</p>
        </div>
      </div>
      <button className=" cursor-pointer mr-212 mt-6 p-5 pt-3 pb-3 bg-white text-black hover:bg-[#CCCCCC]">
        {" "}
        Download Resume
      </button>

      <div className=" box mt-10 w-5xl h-170 ">
        <h1 className="text-2xl ">My Price</h1>
        <div className="flex justify-between mt-5 ">
          <div className="w-125 h-150 bg-[#999999] hover:bg-[#FFFFFF] flex flex-col items-center justify-between">
            <h1 className="text-2xl pr-55 pl-55 pb-10 pt-10 text-white bg-[#3A3A3A]">
              Basic
            </h1>{" "}
            <p className="text-xl">Web Desgin</p>
            <p className="text-xl">Photography</p>
            <p className="text-xl">5GB Storage</p>
            <p className="text-xl">Mail Support</p>{" "}
            <span className="text-2xl">$10</span>{" "}
            <p className="text-xl">Per Month</p>{" "}
            <div className="w-125 h-25 bg-[#999999] hover:bg-[#F1F1F1]  flex justify-center items-center">
              <button className=" cursor-pointer p-4 bg-[#919191] hover:bg-black hover:text-white text-black ">
                Sign Up
              </button>{" "}
            </div>
          </div>
          <div className="w-125 h-150 bg-[#999999] hover:bg-[#FFFFFF] flex flex-col items-center justify-between">
            <h1 className="text-2xl pr-58 pl-58 pb-10 pt-10 text-white bg-[#3A3A3A]">
              Pro
            </h1>{" "}
            <p className="text-xl">Web Desgin</p>
            <p className="text-xl">Photography</p>
            <p className="text-xl">50GB Storage</p>
            <p className="text-xl">Endless Support</p>{" "}
            <span className="text-2xl">$25</span>{" "}
            <p className="text-xl">Per Month</p>{" "}
            <div className="w-125 h-25 bg-[#999999] hover:bg-[#F1F1F1] flex justify-center items-center">
              <button className="p-4 hover:bg-black cursor-pointer hover:text-white text-black bg-[#919191]">
                Sign Up
              </button>{" "}
            </div>
          </div>
        </div>
      </div>
      <div className="w-100 h-80  flex flex-col mr-156 justify-between">
        <h1 className="text-2xl">My Reputation</h1>
        <div className="w-100 h-30  flex ">
          <img
            src="/Images/bandmember.jpg"
            className="w-30 h-25 rounded-full"
            alt=""
          />{" "}
          <div >
          <span className="text-lg text-[#757575]">Chris Fox</span>
          <span className="text-lg text-[#757575]">CEO at Mighty Schools.</span>
          <p className="text-[#757575]">John Doe saved us from a web disaster.</p>
          </div>
        </div>
        <div className="w-100 h-30 flex flex-wrap">
          <img
            src="/Images/avatar_g2.jpg"
            className="w-30 h-25 rounded-full"
            alt=""
          />{" "}
          <div>
          <span className="text-xl text-[#757575]">Rebecca Flex.</span>
          <span className="text-xl text-[#757575]"> CEO at Company</span>
          <p className="text-[#757575]">No one is better than John Doe.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
