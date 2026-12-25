import { ManagementTeamSection } from "@/components/reususables/government";
import { PageIntro } from "@/components/reususables/site";
import { resolvePersonProfileHrefsByNames } from "@/lib/api/public-people";
import { resolveManagementOfficers } from "@/lib/cms/people";
import { managementTeamPage } from "@/lib/content/management-team";

const ManagementTeamView = async () => {
	const officers = await resolveManagementOfficers();
	const profileHrefs = await resolvePersonProfileHrefsByNames(officers.map((officer) => officer.name));

	return (
		<>
			<PageIntro label={managementTeamPage.label} title={managementTeamPage.title} description={managementTeamPage.description} />
			<ManagementTeamSection profileHrefs={profileHrefs} officers={officers} />
		</>
	);
};

export default ManagementTeamView;
