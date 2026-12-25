import { JsonLd } from "@/components/reususables/site";
import { resolveLegalDocument } from "@/lib/cms/pages";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { LegalView } from "@/view";

export async function generateMetadata() {
	const document = await resolveLegalDocument("privacy-policy");
	return createPageMetadata({
		title: document.title,
		description: document.description,
		path: "/privacy-policy",
	});
}

const PrivacyPolicyPage = async () => {
	const document = await resolveLegalDocument("privacy-policy");

	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: document.title, path: "/privacy-policy" },
				])}
			/>
			<LegalView document={document} />
		</>
	);
};

export default PrivacyPolicyPage;
