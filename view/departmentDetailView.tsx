import { DepartmentDetailSection } from "@/components/reususables/government";
import { PageIntro } from "@/components/reususables/site";
import { resolvePersonProfileHrefByName } from "@/lib/api/public-people";
import { resolveNewsList } from "@/lib/cms/news";
import { resolveDepartmentsPageContent } from "@/lib/cms/pages";
import { resolveSiteChrome } from "@/lib/cms/chrome";
import { resolveDepartments } from "@/lib/cms/places";
import { resolveProjects } from "@/lib/cms/projects";
import { departmentDetailCopy, type CouncilDepartment } from "@/lib/content/departments";

type DepartmentDetailViewProps = {
	department: CouncilDepartment;
};

const DepartmentDetailView = async ({ department }: DepartmentDetailViewProps) => {
	const [hodProfileHref, departments, projects, news, departmentsPage, chrome] = await Promise.all([
		resolvePersonProfileHrefByName(department.head.name),
		resolveDepartments(),
		resolveProjects(),
		resolveNewsList(),
		resolveDepartmentsPageContent(),
		resolveSiteChrome(),
	]);
	const ictPage = department.slug === "information-communication-technology" ? departmentsPage.ictPage : undefined;
	const detailCopy = { ...departmentDetailCopy, ...departmentsPage.detailCopy };

	return (
		<>
			<PageIntro
				label={ictPage?.label || detailCopy.label}
				title={ictPage?.title || department.pageTitle}
				description={ictPage?.description || department.description}
				labelHref={ictPage?.labelHref || detailCopy.labelHref}
			/>
			<DepartmentDetailSection
				department={department}
				hodProfileHref={hodProfileHref}
				departments={departments}
				projects={projects}
				articles={news.all}
				copy={detailCopy}
				relatedWork={chrome.relatedWork}
			/>
		</>
	);
};

export default DepartmentDetailView;
