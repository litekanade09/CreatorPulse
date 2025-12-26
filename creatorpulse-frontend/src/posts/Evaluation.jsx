const Evaluation = () => {
  return (
    <div className="w-full bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex flex-col gap-4 shadow-md">
      
      <h1 className="font-bold text-3xl text-black tracking-tight">
        Your Post Evaluation
      </h1>

      <div className="w-full overflow-x-auto">
        <table className="w-full border-2 border-black bg-[#FFFEF0]">
          <thead>
            <tr className="bg-white">
              <th className="border-2 border-black p-3 text-center font-bold text-blue-600 w-20">
                Thumbnail
              </th>
              <th className="border-2 border-black p-3 text-center font-bold text-blue-600 w-64">
                Title
              </th>
              <th className="border-2 border-black p-3 text-center font-bold text-blue-600">
                Platform
              </th>
              <th className="border-2 border-black p-3 text-center font-bold text-blue-600">
                Reach
              </th>
              <th className="border-2 border-black p-3 text-center font-bold text-blue-600">
                Content Type
              </th>
              <th className="border-2 border-black p-3 text-center font-bold text-blue-600">
                Date&Time
              </th>
              <th className="border-2 border-black p-3 text-center font-bold text-blue-600">
                Likes
              </th>
              <th className="border-2 border-black p-3 text-center font-bold text-blue-600">
                Shares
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
                <td className="border-2 border-black p-3 h-12 text-center"></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}

export default Evaluation