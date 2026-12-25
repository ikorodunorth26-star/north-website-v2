import { DepartmentDetailSection } from "@/components/reususables/government";
import { PageIntro } from "@/components/reususables/site";
import { resolvePersonProfileHrefByName } from "@/lib/api/public-people";
import { resolveNewsList } from "@/lib/cms/news";
import { resolveDepartments } from "@/lib/cms/places";
import { resolveProjects } from "@/lib/cms/projects";
import { departmentDetailCopy, type CouncilDepartment } from "@/lib/content/departments";

type DepartmentDetailViewProps = {
	department: CouncilDepartment;
};

const DepartmentDetailView = async ({ department }: DepartmentDetailViewProps) => {
	const [hodProfileHref, departments, projects, news] = await Promise.all([
		resolvePersonProfileHrefByName(department.head.name),
		resolveDepartments(),
		resolveProjects(),
		resolveNewsList(),
	]);

	return (
		<>
			<PageIntro
				label={departmentDetailCopy.label}
				title={department.pageTitle}
				description={department.description}
				labelHref={departmentDetailCopy.labelHref}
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
