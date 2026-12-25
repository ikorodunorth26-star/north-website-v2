import { LegislativeHouseSection } from "@/components/reususables/government";
import { PageIntro } from "@/components/reususables/site";
import { resolvePersonProfileHrefsByNames } from "@/lib/api/public-people";
import { resolvePageIntro } from "@/lib/cms/pages";
import { resolveLegislativeMembers } from "@/lib/cms/people";
import { legislativeHousePage } from "@/lib/content/legislative-house";

const LegislativeHouseView = async () => {
	const [members, page] = await Promise.all([
		resolveLegislativeMembers(),
		resolvePageIntro("legislative", legislativeHousePage),
	]);
	const profileHrefs = await resolvePersonProfileHrefsByNames(members.map((member) => member.name));

	return (
		<>
			<PageIntro label={page.label} title={page.title} description={page.description} />
			<LegislativeHouseSection profileHrefs={profileHrefs} members={members} />
		</>
	);
};

export default LegislativeHouseView;
