import { ManagementTeamSection } from "@/components/reususables/government";
import { PageIntro } from "@/components/reususables/site";
import { resolvePersonProfileHrefsByNames } from "@/lib/api/public-people";
import { resolveManagementPage } from "@/lib/cms/pages";
import { resolveManagementOfficers } from "@/lib/cms/people";

const ManagementTeamView = async () => {
	const [officers, page] = await Promise.all([resolveManagementOfficers(), resolveManagementPage()]);
	const profileHrefs = await resolvePersonProfileHrefsByNames(officers.map((officer) => officer.name));

	return (
		<>
			<PageIntro label={page.page.label} title={page.page.title} description={page.page.description} />
			<ManagementTeamSection
				profileHrefs={profileHrefs}
				officers={officers}
				overview={page.overview}
				directoryTitle={page.directory.title}
				directoryDescription={page.directory.description}
				related={page.related}
			/>
		</>
	);
};

export default ManagementTeamView;
