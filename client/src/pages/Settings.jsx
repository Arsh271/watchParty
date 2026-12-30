export function Settings({ title, description }) {
  return (
    <section className="flex flex-col gap-6">
      <div className="pb-5 border-b border-[#efefef]">
        <h1 className="font-display [font-feature-settings:'ss01'_1] text-[28px] sm:text-[32px] font-bold leading-[36px] text-black m-0">
          {title}
        </h1>
        {description && (
          <p className="text-[15px] font-normal leading-[22px] text-[#5e5e5e] m-0 mt-1.5">
            {description}
          </p>
        )}
      </div>

      <div className="rounded-[16px] border border-[#efefef] bg-[#fafafa] px-6 py-12 flex flex-col items-center text-center gap-2">
        <p className="m-0 text-[16px] font-semibold text-black">Coming soon</p>
        <p className="m-0 text-[14px] text-[#5e5e5e] max-w-[38ch]">
          This section is not built yet. Check back later.
        </p>
      </div>
    </section>
  )
}
