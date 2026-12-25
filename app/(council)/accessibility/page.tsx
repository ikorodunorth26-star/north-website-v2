import { JsonLd } from "@/components/reususables/site";
import { resolveLegalDocument } from "@/lib/cms/pages";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { LegalView } from "@/view";

export async function generateMetadata() {
	const document = await resolveLegalDocument("accessibility");
	return createPageMetadata({
		title: document.title,
		description: document.description,
		path: "/accessibility",
	});
}

const AccessibilityPage = async () => {
	const document = await resolveLegalDocument("accessibility");

	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: document.title, path: "/accessibility" },
				])}
			/>
			<LegalView document={document} />
		</>
	);
};

export default AccessibilityPage;
