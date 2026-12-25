import { ExecutiveCouncilSection } from "@/components/reususables/government";
import { PageIntro } from "@/components/reususables/site";
import { resolvePersonProfileHrefsByNames } from "@/lib/api/public-people";
import { resolvePageIntro } from "@/lib/cms/pages";
import { resolveExecutiveDirectory } from "@/lib/cms/people";
import { executiveCouncilPage } from "@/lib/content/executive-council";

const ExecutiveCouncilView = async () => {
	const [directory, page] = await Promise.all([
		resolveExecutiveDirectory(),
		resolvePageIntro("executive", executiveCouncilPage),
	]);
	const names = [directory.office.name, ...directory.members.map((member) => member.name)];
	const profileHrefs = await resolvePersonProfileHrefsByNames(names);
	const chairmanProfileHref = profileHrefs.get(directory.office.name) ?? null;

	return (
		<>
			<PageIntro label={page.label} title={page.title} description={page.description} />
			<ExecutiveCouncilSection chairmanProfileHref={chairmanProfileHref} profileHrefs={profileHrefs} office={directory.office} members={directory.members} />
		</>
	);
};

export default ExecutiveCouncilView;
