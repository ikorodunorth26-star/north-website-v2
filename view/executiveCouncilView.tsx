import { ExecutiveCouncilSection } from "@/components/reususables/government";
import { PageIntro } from "@/components/reususables/site";
import { resolvePersonProfileHrefsByNames } from "@/lib/api/public-people";
import { resolveExecutivePage } from "@/lib/cms/pages";
import { resolveExecutiveDirectory } from "@/lib/cms/people";

const ExecutiveCouncilView = async () => {
	const [directory, page] = await Promise.all([resolveExecutiveDirectory(), resolveExecutivePage()]);
	const office = {
		...directory.office,
		heading: page.office.heading,
		introduction: page.office.introduction,
		briefLabel: page.office.briefLabel,
		statement: page.office.statement,
		paragraphs: page.office.paragraphs,
		email: directory.office.email || page.office.email,
		phone: page.office.phone || directory.office.phone,
		phoneHref: page.office.phoneHref || directory.office.phoneHref,
		profileLabel: page.office.profileLabel,
	};
	const names = [office.name, ...directory.members.map((member) => member.name)];
	const profileHrefs = await resolvePersonProfileHrefsByNames(names);
	const chairmanProfileHref = profileHrefs.get(office.name) ?? null;

	return (
		<>
			<PageIntro label={page.page.label} title={page.page.title} description={page.page.description} />
			<ExecutiveCouncilSection
				chairmanProfileHref={chairmanProfileHref}
				profileHrefs={profileHrefs}
				office={office}
				members={directory.members}
				directoryTitle={page.directory.title}
				directoryDescription={page.directory.description}
				related={page.related}
			/>
		</>
	);
};

export default ExecutiveCouncilView;
