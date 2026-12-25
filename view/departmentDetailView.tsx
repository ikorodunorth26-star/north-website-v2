import { DepartmentDetailSection } from "@/components/reususables/government";
import { PageIntro } from "@/components/reususables/site";
import { resolvePersonProfileHrefByName } from "@/lib/api/public-people";
import { resolveNewsList } from "@/lib/cms/news";
import { resolveDepartmentsPageContent } from "@/lib/cms/pages";
import { resolveDepartments } from "@/lib/cms/places";
import { resolveProjects } from "@/lib/cms/projects";
import { departmentDetailCopy, type CouncilDepartment } from "@/lib/content/departments";

type DepartmentDetailViewProps = {
	department: CouncilDepartment;
};

const DepartmentDetailView = async ({ department }: DepartmentDetailViewProps) => {
	const [hodProfileHref, departments, projects, news, departmentsPage] = await Promise.all([
		resolvePersonProfileHrefByName(department.head.name),
		resolveDepartments(),
		resolveProjects(),
		resolveNewsList(),
		resolveDepartmentsPageContent(),
	]);
	const ictPage = department.slug === "information-communication-technology" ? departmentsPage.ictPage : undefined;

	return (
		<>
			<PageIntro
				label={ictPage?.label || departmentDetailCopy.label}
				title={ictPage?.title || department.pageTitle}
				description={ictPage?.description || department.description}
				labelHref={ictPage?.labelHref || departmentDetailCopy.labelHref}
			/>
			<DepartmentDetailSection
				department={department}
				hodProfileHref={hodProfileHref}
				departments={departments}
				projects={projects}
				articles={news.all}
			/>
		</>
	);
};

export default DepartmentDetailView;
