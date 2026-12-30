const pulse = "animate-pulse rounded-2xl bg-[#e4e0d4] motion-reduce:animate-none";

function Bone({ className }: { className: string }) {
	return <div className={`${pulse} ${className}`} />;
}

export function HeaderSkeleton() {
	return (
		<header className="fixed inset-x-0 top-5 z-50 lg:top-6" aria-hidden="true">
			<div className="relative mx-auto w-full max-w-council px-5 md:px-10 min-[1408px]:px-0">
				<div className="flex h-16 w-full items-center justify-between rounded-[40px] border border-white/10 bg-council-nav/90 pl-2.5 pr-[18px] backdrop-blur-[15px] lg:h-[76px] lg:bg-council-nav/80 lg:pl-4 lg:pr-10">
					<div className="flex items-center gap-3">
						<Bone className="size-11 rounded-full bg-white/15 lg:size-14" />
						<div className="flex flex-col gap-2">
							<Bone className="h-2.5 w-20 bg-white/20" />
							<Bone className="h-2.5 w-24 bg-white/15" />
						</div>
					</div>
					<div className="hidden items-center gap-5 lg:flex">
						<Bone className="h-3 w-12 bg-white/20" />
						<Bone className="h-3 w-20 bg-white/15" />
						<Bone className="h-3 w-14 bg-white/15" />
						<Bone className="h-3 w-12 bg-white/15" />
					</div>
					<Bone className="h-3 w-12 bg-white/20 lg:hidden" />
				</div>
			</div>
		</header>
	);
}

export function FooterSkeleton() {
	return (
		<footer className="bg-council-dark px-5 py-16 md:px-10" aria-hidden="true">
			<div className="mx-auto flex w-full max-w-council flex-col gap-6">
				<Bone className="h-10 w-[min(100%,28rem)] bg-white/10" />
				<Bone className="h-4 w-[min(100%,22rem)] bg-white/10" />
				<div className="mt-6 grid gap-4 sm:grid-cols-3">
					<Bone className="h-24 bg-white/10" />
					<Bone className="h-24 bg-white/10" />
					<Bone className="h-24 bg-white/10" />
				</div>
			</div>
		</footer>
	);
}

function HomeHeroSkeleton() {
	return (
		<section className="relative min-h-svh overflow-hidden bg-council-green lg:min-h-[800px]">
			<div className="absolute inset-0 animate-pulse bg-[#1d4a3e] motion-reduce:animate-none" />
			<div className="relative mx-auto flex min-h-svh max-w-council flex-col justify-end gap-4 px-5 py-16 md:px-10 lg:min-h-[800px] lg:justify-center min-[1408px]:px-0">
				<Bone className="h-4 w-28 bg-white/20" />
				<Bone className="h-12 w-[min(100%,28rem)] bg-white/25 sm:h-16" />
				<Bone className="h-12 w-[min(100%,20rem)] bg-white/20 sm:h-16" />
				<Bone className="mt-2 h-4 w-[min(100%,32rem)] bg-white/15" />
				<Bone className="h-4 w-[min(100%,24rem)] bg-white/15" />
				<Bone className="mt-4 h-12 w-40 rounded-full bg-council-lime/70" />
			</div>
		</section>
	);
}

function PageIntroSkeleton() {
	return (
		<section className="relative min-h-[500px] overflow-hidden bg-council-green lg:min-h-[596px]">
			<div className="absolute inset-0 animate-pulse bg-[#1d4a3e] motion-reduce:animate-none" />
			<div className="relative mx-auto flex min-h-[500px] w-full max-w-council flex-col px-5 pb-14 pt-[255px] md:px-10 lg:min-h-[596px] lg:pt-[234px] min-[1408px]:px-0">
				<Bone className="h-10 w-36 rounded-full bg-council-lime/70" />
				<Bone className="mt-5 h-12 w-[min(100%,28rem)] bg-white/25 lg:h-16" />
				<Bone className="mt-3 h-12 w-[min(100%,18rem)] bg-white/20 lg:h-16" />
				<Bone className="mt-5 h-4 w-[min(100%,32rem)] bg-white/15" />
			</div>
		</section>
	);
}

function CardGridSkeleton() {
	return (
		<section className="mx-auto flex max-w-council flex-col gap-8 px-5 py-14 md:px-10 lg:py-20 min-[1408px]:px-0">
			<div className="flex flex-col gap-3">
				<Bone className="h-3 w-24" />
				<Bone className="h-9 w-[min(100%,22rem)]" />
				<Bone className="h-4 w-[min(100%,34rem)]" />
			</div>
			<div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
				{Array.from({ length: 3 }, (_, index) => (
					<div key={index} className="overflow-hidden rounded-[28px] border border-[#e4e0d4] bg-white">
						<Bone className="aspect-[16/10] rounded-none" />
						<div className="flex flex-col gap-3 p-5">
							<Bone className="h-3 w-20" />
							<Bone className="h-6 w-4/5" />
							<Bone className="h-4 w-full" />
							<Bone className="h-4 w-2/3" />
						</div>
					</div>
				))}
			</div>
		</section>
	);
}

export function PageSkeleton({
	variant = "page",
	withChrome = false,
}: {
	variant?: "home" | "page";
	withChrome?: boolean;
}) {
	return (
		<div className="bg-[#f8f7f2]" role="status" aria-live="polite" aria-busy="true">
			<span className="sr-only">Loading page</span>
			{withChrome ? <HeaderSkeleton /> : null}
			{variant === "home" ? <HomeHeroSkeleton /> : <PageIntroSkeleton />}
			<CardGridSkeleton />
			{withChrome ? <FooterSkeleton /> : null}
		</div>
	);
}
