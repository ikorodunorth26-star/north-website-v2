import { LandmarksSection } from "@/components/reususables/landmarks";
import { PageIntro } from "@/components/reususables/site";
import { resolveLandmarks } from "@/lib/cms/places";
import { landmarksPage } from "@/lib/content/landmarks";

const LandmarksView = async () => {
	const resolved = await resolveLandmarks();

	return (
		<>
			<PageIntro label={landmarksPage.label} title={landmarksPage.title} description={landmarksPage.description} />
			<LandmarksSection landmarks={resolved.landmarks} cultureNotes={resolved.cultureNotes} />
		</>
	);
};

export default LandmarksView;
