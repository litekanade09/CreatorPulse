function Navigation() {
  return (
    <nav className="flex justify-center items-center w-full py-6">
      {/* Main Container */}
      <div className="flex items-center bg-[#FCFFD9] px-8 py-3 rounded-full border border-gray-200 shadow-sm gap-8">
        
        {/* Logo */}
        <div className="font-bold text-xl tracking-tight">
          CreatorPulse
        </div>

        {/* Links Group */}
        <div className="flex items-center gap-6"> 
            <div className="text-md font-medium cursor-pointer border-b-2 border-blue-500">
                Portfolio
            </div>
            
            {/* Vertical Divider */}
            <div className="h-6 w-[1px] bg-gray-400"></div>

            <div className="text-md font-medium text-gray-700 cursor-pointer hover:text-black">
                Posts
            </div>

            {/* Vertical Divider */}
            <div className="h-6 w-[1px] bg-gray-400"></div>

            <div className="text-md font-medium text-gray-700 cursor-pointer hover:text-black">
                Work
            </div>
        </div>

      </div>
    </nav>
  )
}

export default Navigation