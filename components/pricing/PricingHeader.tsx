export function PricingHeader() {
	return (
		<div className="flex flex-col md:flex-row justify-between items-start mb-[40px] gap-6">
			<div className="max-w-4xl flex flex-col gap-2 text-center">
				<h1 className="text-4xl md:text-5xl lg:text-[4rem] font-roboto leading-tight font-normal tracking-tighter text-gray-900">
					Choose a plan that is right for you
				</h1>
				<p className="text-base md:text-lg lg:text-[19px] tracking-tight font-untitled-sans text-gray-500 mt-2 md:mt-3 leading-relaxed">
					Choose a plan that will help you create professional videos with AI
					quickly and easily. Suitable for personal projects, teamwork and
					large-scale content.
				</p>
			</div>
		</div>
	);
}
