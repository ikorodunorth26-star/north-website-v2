import { LegislativeHouseSection } from "@/components/reususables/government";
import { PageIntro } from "@/components/reususables/site";
import { resolvePersonProfileHrefsByNames } from "@/lib/api/public-people";
import { resolveLegislativePage } from "@/lib/cms/pages";
import { resolveLegislativeMembers } from "@/lib/cms/people";

const LegislativeHouseView = async () => {
	const [members, page] = await Promise.all([resolveLegislativeMembers(), resolveLegislativePage()]);
	const profileHrefs = await resolvePersonProfileHrefsByNames(members.map((member) => member.name));

	return (
		<>
			<PageIntro label={page.page.label} title={page.page.title} description={page.page.description} />
			<LegislativeHouseSection
				profileHrefs={profileHrefs}
				members={members}
				overview={page.overview}
				directoryTitle={page.directory.title}
				directoryDescription={page.directory.description}
			/>
		</>
	);
};

export default LegislativeHouseView;
