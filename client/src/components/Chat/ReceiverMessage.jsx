
const ReceiverMessage = ({message}) => {
  return (
    <div className="flex items-end gap-2.5 flex-row">
                <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full text-[12px] font-medium inline-flex items-center justify-center shrink-0 bg-[#efefef] text-black"
                >
                    {message.senderName.slice(0,2).toUpperCase()}
                </span>
                <div className="max-w-[78%] rounded-[16px] px-3.5 py-2.5 bg-[#efefef] text-black">
                    <div className="flex items-baseline justify-between gap-3 mb-0.5">
                        <span className="text-[12px] leading-[20px] font-medium text-[#5e5e5e]">
                            {message.senderName.trim()}
                        </span>
                        <span className="text-[12px] font-normal leading-[20px] text-[#5e5e5e]">
                            {new Date(message.createdAt).toLocaleTimeString([],{hour: "2-digit", minute: "2-digit"})}
                        </span>
                    </div>
                    <p className="text-[14px] font-normal leading-[20px] m-0 break-words">
                        {message.message}
                    </p>
                </div>
            </div>
  )
}

export default ReceiverMessage
