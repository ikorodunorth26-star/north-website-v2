import { LandmarksSection } from "@/components/reususables/landmarks";
import { PageIntro } from "@/components/reususables/site";
import { resolveLandmarksPage } from "@/lib/cms/pages";
import { resolveLandmarks } from "@/lib/cms/places";

const LandmarksView = async () => {
	const [resolved, page] = await Promise.all([resolveLandmarks(), resolveLandmarksPage()]);

	return (
		<>
			<PageIntro label={page.label} title={page.title} description={page.description} />
			<LandmarksSection
				landmarks={resolved.landmarks}
				cultureNotes={resolved.cultureNotes}
				groups={resolved.groups}
				listEyebrow={resolved.listEyebrow}
				listTitle={resolved.listTitle}
				cultureEyebrow={resolved.cultureEyebrow}
				cultureTitle={resolved.cultureTitle}
			/>
		</>
	);
};

export default LandmarksView;
