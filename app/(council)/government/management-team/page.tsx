import { managementTeamPage } from "@/lib/content/management-team";
import { JsonLd } from "@/components/reususables/site";
import { cmsPageIntro } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { ManagementTeamView } from "@/view";

const fallback = {
	title: "Management Team",
	description: managementTeamPage.description,
};

export async function generateMetadata() {
	const intro = await cmsPageIntro("management", fallback);
	return createPageMetadata({
		title: intro.title,
		description: intro.description,
		path: "/government/management-team",
	});
}

const ManagementTeamPage = async () => {
	const intro = await cmsPageIntro("management", fallback);
	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: intro.title, path: "/government/management-team" },
				])}
			/>
			<ManagementTeamView />
		</>
	);
};

export default ManagementTeamPage;
