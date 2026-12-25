import { ManagementTeamSection } from "@/components/reususables/government";
import { PageIntro } from "@/components/reususables/site";
import { resolvePersonProfileHrefsByNames } from "@/lib/api/public-people";
import { resolvePageIntro } from "@/lib/cms/pages";
import { resolveManagementOfficers } from "@/lib/cms/people";
import { managementTeamPage } from "@/lib/content/management-team";

const ManagementTeamView = async () => {
	const [officers, page] = await Promise.all([
		resolveManagementOfficers(),
		resolvePageIntro("management", managementTeamPage),
	]);
	const profileHrefs = await resolvePersonProfileHrefsByNames(officers.map((officer) => officer.name));

	return (
		<>
			<PageIntro label={page.label} title={page.title} description={page.description} />
			<ManagementTeamSection profileHrefs={profileHrefs} officers={officers} />
		</>
	);
};

export default ManagementTeamView;
