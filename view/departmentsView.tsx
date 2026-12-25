import { DepartmentsSection } from "@/components/reususables/government";
import { PageIntro } from "@/components/reususables/site";
import { resolveDepartmentsPageContent } from "@/lib/cms/pages";
import { resolveDepartments } from "@/lib/cms/places";

const DepartmentsView = async () => {
	const [page, departments] = await Promise.all([resolveDepartmentsPageContent(), resolveDepartments()]);

	return (
		<>
			<PageIntro label={page.page.label} title={page.page.title} description={page.page.description} />
			<DepartmentsSection departments={departments} directory={page.directory} reach={page.reach} />
		</>
	);
};

export default DepartmentsView;
