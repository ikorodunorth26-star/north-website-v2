import { departmentsPage } from "@/lib/content/departments";
import { JsonLd } from "@/components/reususables/site";
import { cmsPageIntro } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { DepartmentsView } from "@/view";

const fallback = {
	title: "Departments",
	description: departmentsPage.description,
};

export async function generateMetadata() {
	const intro = await cmsPageIntro("departments", fallback);
	return createPageMetadata({
		title: intro.title,
		description: intro.description,
		path: "/government/departments",
	});
}

const DepartmentsPage = async () => {
	const intro = await cmsPageIntro("departments", fallback);
	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: intro.title, path: "/government/departments" },
				])}
			/>
			<DepartmentsView />
		</>
	);
};

export default DepartmentsPage;
