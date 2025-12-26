import Heatmap from './heatmap'
import Evaluation from './Evaluation'
import Make from './make'
const Posts = () => {
  return (
    <div className="w-full px-1">
      <div className="max-w-8xl mx-auto bg-[#F9FF9F] min-h-[900px] rounded-[3rem] border border-gray-200 shadow-sm p-8 flex flex-col gap-6">
        <Evaluation />
        {/* Heatmap Section */}
        <div className="h-[350px] w-full bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 flex items-center justify-between shadow-md">
          <h1 className="font-bold text-4xl text-black tracking-tight">
            Best Time to Post
          </h1>
          <div className="h-[300px] w-[600px] bg-[#FFD99F] flex items-center justify-center rounded-xl">
            <Heatmap />
          </div>
        </div>

        {/* Evaluation Section */}
        
        <Make />
      </div>
    </div>
  )
}

export default Posts