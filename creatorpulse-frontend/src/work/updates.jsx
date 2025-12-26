

const Updates = () => {
  return (
    <div className="w-full px-1">
      <div className="max-w-8xl mx-auto bg-[#F9FF9F] min-h-[900px] rounded-[3rem] border border-gray-200 shadow-sm p-8 flex flex-col gap-6">
        
        {/* Work Updates Table */}
        <div className="w-full bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex flex-col gap-4 shadow-md">
          <h1 className="font-bold text-3xl text-black tracking-tight">
            Your Work Updates
          </h1>

          <div className="w-full overflow-x-auto">
            <table className="w-full border-2 border-black bg-[#FFFEF0]">
              <thead>
                <tr className="bg-white">
                  <th className="border-2 border-black p-3 text-center font-bold text-blue-600 w-20">
                    Brands
                  </th>
                  <th className="border-2 border-black p-3 text-center font-bold text-blue-600 w-64">
                    Post Type
                  </th>
                  <th className="border-2 border-black p-3 text-center font-bold text-blue-600">
                    Platform
                  </th>
                  <th className="border-2 border-black p-3 text-center font-bold text-blue-600">
                    Amount
                  </th>
                  <th className="border-2 border-black p-3 text-center font-bold text-blue-600">
                    Project Type
                  </th>
                  <th className="border-2 border-black p-3 text-center font-bold text-blue-600">
                    No. of Posts
                  </th>
                  <th className="border-2 border-black p-3 text-center font-bold text-blue-600">
                    Date&Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {[...Array(8)].map((_, index) => (
                  <tr key={index} className="bg-[#FFFEF0]">
                    <td className="border-2 border-black p-3 h-12 text-center"></td>
                    <td className="border-2 border-black p-3 h-12 text-center"></td>
                    <td className="border-2 border-black p-3 h-12 text-center"></td>
                    <td className="border-2 border-black p-3 h-12 text-center"></td>
                    <td className="border-2 border-black p-3 h-12 text-center"></td>
                    <td className="border-2 border-black p-3 h-12 text-center"></td>
                    <td className="border-2 border-black p-3 h-12 text-center"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Youtube Updates */}
        <div className="h-[350px] w-full bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex items-center justify-between shadow-md">
          <h1 className="font-bold text-4xl text-black tracking-tight">
            Youtube
          </h1>
          <div className="h-[300px] w-[600px] bg-[#FFFEF0] border-2 border-black rounded-3xl p-8 flex items-center justify-between shadow-md">
            <div>Youtube Analytics</div>
          </div>
        </div>
        
      </div>
    </div>
  )
}

export default Updates