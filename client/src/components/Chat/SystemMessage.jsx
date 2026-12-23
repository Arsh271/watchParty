
const SystemMessage = ({roomCode}) => {
  return (
    <div className="flex justify-center my-1">
                <span className="text-[12px] font-normal leading-[20px] text-[#5e5e5e] bg-[#f3f3f3] px-3 py-1 rounded-[999px] text-center">
                    Room {roomCode} is ready. Share the code to watch together.
                </span>
            </div>
  )
}

export default SystemMessage
