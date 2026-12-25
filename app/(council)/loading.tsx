const CouncilLoading = () => {
	return (
		<div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-5 py-24 text-center" role="status" aria-live="polite">
			<div className="size-8 animate-spin rounded-full border-2 border-council-green border-t-transparent" aria-hidden="true" />
			<p className="text-base font-medium text-council-green">Loading this page</p>
			<p className="max-w-md text-sm text-council-subtle">The latest council information is being loaded.</p>
		</div>
	);
};

export default CouncilLoading;
