import { LegislativeHouseSection } from "@/components/reususables/government";
import { PageIntro } from "@/components/reususables/site";
import { resolvePersonProfileHrefsByNames } from "@/lib/api/public-people";
import { resolveLegislativeMembers } from "@/lib/cms/people";
import { legislativeHousePage } from "@/lib/content/legislative-house";

const LegislativeHouseView = async () => {
	const members = await resolveLegislativeMembers();
	const profileHrefs = await resolvePersonProfileHrefsByNames(members.map((member) => member.name));

	return (
		<>
			<PageIntro label={legislativeHousePage.label} title={legislativeHousePage.title} description={legislativeHousePage.description} />
			<LegislativeHouseSection profileHrefs={profileHrefs} members={members} />
		</>
	);
};

export default LegislativeHouseView;
