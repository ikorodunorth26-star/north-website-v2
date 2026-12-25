import { WardSection } from "@/components/reususables/wards";
import { resolveNewsList } from "@/lib/cms/news";
import { resolveDepartments, resolveWards } from "@/lib/cms/places";
import { resolveProjects } from "@/lib/cms/projects";
import { resolveSiteChrome } from "@/lib/cms/chrome";
import type { WardRecord } from "@/lib/content/wards";

const WardView = async ({ slug, ward }: { slug: string; ward: WardRecord }) => {
	const [wards, projects, news, departments, chrome] = await Promise.all([resolveWards(), resolveProjects(), resolveNewsList(), resolveDepartments(), resolveSiteChrome()]);

	return <WardSection slug={slug} ward={ward} wards={wards} projects={projects} articles={news.all} departments={departments} relatedWork={chrome.relatedWork} labels={chrome.wardCopy} />;
};

export default WardView;
