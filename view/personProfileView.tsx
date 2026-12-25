import { PersonProfileSection } from "@/components/reususables/government";
import { resolveSiteChrome } from "@/lib/cms/chrome";
import type { PersonProfile } from "@/lib/content/people";

type PersonProfileViewProps = {
	person: PersonProfile;
};

const PersonProfileView = async ({ person }: PersonProfileViewProps) => {
	const chrome = await resolveSiteChrome();
	return <PersonProfileSection person={person} copy={chrome.profileCopy} />;
};

export default PersonProfileView;
