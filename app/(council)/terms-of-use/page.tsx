import { JsonLd } from "@/components/reususables/site";
import { resolveLegalDocument } from "@/lib/cms/pages";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { LegalView } from "@/view";

export async function generateMetadata() {
	const document = await resolveLegalDocument("terms-of-use");
	return createPageMetadata({
		title: document.title,
		description: document.description,
		path: "/terms-of-use",
	});
}

const TermsOfUsePage = async () => {
	const document = await resolveLegalDocument("terms-of-use");

	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: document.title, path: "/terms-of-use" },
				])}
			/>
			<LegalView document={document} />
		</>
	);
};

export default TermsOfUsePage;
