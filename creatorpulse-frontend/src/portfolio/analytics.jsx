const Analytics = () => {
  return (
    <div className='w-full px-1'>
      <div className='max-w-8xl mx-auto bg-[#F9FF9F] min-h-[900px] rounded-[3rem] border border-gray-200 shadow-sm p-8 flex flex-col gap-3'>
        
        {/* Top Section - Profile and Stats */}
        <div className='flex flex-row gap-3'>
          
          {/* Profile Card Container */}
          <div className='flex flex-col gap-3'>
            <div className='h-[770px] w-[280px] bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex flex-col items-center shadow-md'>
              
              {/* Profile Photo Circle */}
              <div className="h-[200px] w-[200px] border-2 border-black rounded-full flex items-center justify-center overflow-hidden bg-gray-50 mb-6">
                <span className="text-gray-400 font-medium">Profile Photo</span>
              </div>

              {/* Account Holder Name */}
              <h2 className="font-bold text-2xl text-center mb-4 text-black tracking-tight">
                Account Holder Name
              </h2>

              {/* Divider Line */}
              <div className="h-[2px] w-[80%] bg-black/10 mt-auto" />
              
              {/* Subtitle */}
              <p className="text-gray-500 text-sm mt-4">Creator Dashboard</p>
            </div>

            {/* Content Performance Block */}
            <div className='h-[375px] w-[280px] bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex flex-col items-center shadow-md'>
              <h2 className="font-bold text-2xl text-center mb-4 text-black tracking-tight">
                Content Performance
              </h2>
              {/* Add your content here */}
            </div>
          </div>

          {/* Right side content */}
          <div className="flex flex-col gap-3 flex-1">
            
            {/* Top row - Stats */}
            <div className="flex flex-row gap-3">
              
              {/* Follower count */}
              <div className="h-[200px] w-[250px] bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex flex-col items-center shadow-md">
                <h2 className="font-bold text-2xl text-center mb-4 text-[#404040] tracking-tight">
                  Follower Count
                </h2>
              </div>
              
              {/* Reach */}
              <div className="h-[200px] w-[250px] bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex flex-col items-center shadow-md">
                <h2 className="font-bold text-2xl text-center mb-4 text-[#404040] tracking-tight">
                  Reach
                </h2>
              </div>
              
              {/* Streak */}
              <div className="h-[200px] w-[450px] bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex flex-col items-center shadow-md">
                <h2 className="font-bold text-2xl text-center mb-4 text-[#404040] tracking-tight">
                  Streak
                </h2>
              </div>
            </div>

            {/* Middle row - Two column layout */}
            <div className="flex flex-row gap-3">
              
              {/* Left column - Stacked cards */}
              <div className="flex flex-col gap-3">
                
                {/* Engagement Rate */}
                <div className="h-[175px] w-[555px] bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex flex-col items-center shadow-md">
                  <h2 className="font-bold text-2xl text-center mb-4 text-[#404040] tracking-tight">
                    Engagement Rate
                  </h2>
                  <div className="flex items-center gap-8">
                    <div className="text-md font-medium text-gray-700 cursor-pointer hover:text-black">
                      Likes
                    </div>

                    <div className="h-6 w-[2px] bg-black" />

                    <div className="text-md font-medium text-gray-700 cursor-pointer hover:text-black">
                      Comments
                    </div>

                    <div className="h-6 w-[2px] bg-black" />

                    <div className="text-md font-medium text-gray-700 cursor-pointer hover:text-black">
                      Shares
                    </div>
                  </div>
                </div>
                
                {/* Date wise follower growth Graph */}
                <div className="h-[375px] w-[555px] bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex flex-col items-center shadow-md">
                  <h2 className="font-bold text-2xl text-center mb-4 text-[#404040] tracking-tight">
                    Date wise follower growth Graph
                  </h2>
                  {/* Add your content here */}
                </div>

                {/* Post Wise Engagement Growth */}
                <div className="h-[375px] w-[555px] bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex flex-col items-center shadow-md">
                  <h2 className="font-bold text-2xl text-center mb-4 text-[#404040] tracking-tight">
                    Post Wise Engagement Growth
                  </h2>
                  {/* Add your content here */}
                </div>
                
              </div>

              {/* Right column - Platforms and new block */}
              <div className="flex flex-col gap-3">
                <div className="h-[750px] w-[408px] bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex flex-col shadow-md">
                  <h2 className="font-bold text-2xl text-center mb-4 text-[#404040] tracking-tight">
                    Platforms
                  </h2>
                  {/* Platform content goes here */}
                </div>
                
                {/* New block below Platforms */}
                <div className="h-[200px] w-[408px] bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex flex-col items-center shadow-md">
                  <h2 className="font-bold text-2xl text-center mb-4 text-[#404040] tracking-tight">
                    New Block
                  </h2>
                  {/* Add your content here */}
                </div>
                
              </div>
              
            </div>
            
          </div>
        </div>

        {/* Bottom Section - AI Insights */}
        <div className='h-[200px] w-[850px] bg-[#FCFFD9] border-2 border-black rounded-3xl py-5 flex flex-col items-center shadow-md'>
          <h2 className="font-bold text-2xl text-black">AI Insights</h2>
        </div>

      </div>
    </div>
  )
}

export default Analytics