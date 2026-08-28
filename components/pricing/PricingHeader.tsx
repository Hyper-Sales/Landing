export function PricingHeader() {
  return (
    <div className="mb-[40px] flex flex-col items-start justify-between gap-6 md:flex-row">
      <div className="flex max-w-4xl flex-col gap-2 text-center">
        <h1 className="font-roboto text-4xl leading-tight font-normal tracking-tighter text-gray-900 md:text-5xl lg:text-[4rem]">
          Choose a plan that is right for you
        </h1>
        <p className="mt-2 font-untitled-sans text-base leading-relaxed tracking-tight text-gray-500 md:mt-3 md:text-lg lg:text-[19px]">
          Choose a plan that will help you create professional videos with AI
          quickly and easily. Suitable for personal projects, teamwork and
          large-scale content.
        </p>
      </div>
    </div>
  );
}
