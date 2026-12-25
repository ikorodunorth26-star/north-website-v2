import { NulgeExcoSection } from "@/components/reususables/government";
import { PageIntro } from "@/components/reususables/site";
import { resolvePersonProfileHrefsByNames } from "@/lib/api/public-people";
import { resolveNulgePage } from "@/lib/cms/pages";
import { resolveNulgeOfficerRecords } from "@/lib/cms/people";

const NulgeExcoView = async () => {
	const [officers, page] = await Promise.all([resolveNulgeOfficerRecords(), resolveNulgePage()]);
	const profileHrefs = await resolvePersonProfileHrefsByNames(officers.map((officer) => officer.name));

	return (
		<>
			<PageIntro label={page.page.label} title={page.page.title} description={page.page.description} />
			<NulgeExcoSection
				officers={officers}
				overview={page.overview}
				directoryTitle={page.directory.title}
				directoryDescription={page.directory.description}
				related={page.related}
				profileHrefs={profileHrefs}
			/>
		</>
	);
};

export default NulgeExcoView;
