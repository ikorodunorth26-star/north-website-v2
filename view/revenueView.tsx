import RevenuePortal from "@/components/reususables/revenue/revenue-portal";
import { resolveRevenuePage } from "@/lib/cms/pages";

const RevenueView = async () => {
	const revenue = await resolveRevenuePage();
	return <RevenuePortal copy={revenue} />;
};

export default RevenueView;
