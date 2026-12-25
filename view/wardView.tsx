import { WardSection } from "@/components/reususables/wards";
import { resolveNewsList } from "@/lib/cms/news";
import { resolveDepartments, resolveWards } from "@/lib/cms/places";
import { resolveProjects } from "@/lib/cms/projects";
import type { WardRecord } from "@/lib/content/wards";

const WardView = async ({ slug, ward }: { slug: string; ward: WardRecord }) => {
	const [wards, projects, news, departments] = await Promise.all([resolveWards(), resolveProjects(), resolveNewsList(), resolveDepartments()]);

	return <WardSection slug={slug} ward={ward} wards={wards} projects={projects} articles={news.all} departments={departments} />;
};

export default WardView;
