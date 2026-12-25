import type { NulgeOfficer } from "@/lib/content/nulge-exco";
import { nulgeDirectory, withNulgeComradePrefix } from "@/lib/content/nulge-exco";
import {
	findStaticPersonProfileByName,
	getStaticPersonProfile,
	hasPublicProfile,
	listStaticPublicProfiles,
	personHref,
	personNamesMatch,
	personSlugFromName,
	type PersonProfile,
	type PersonTeam,
} from "@/lib/content/people";
import { fetchPublicPeopleRecords, fetchPublicPersonRecord, resolveNulgeOfficerRecords } from "@/lib/cms/people";
import type { PublicPerson } from "@/lib/cms/types";

export async function fetchPublicPeople(team?: string): Promise<PublicPerson[]> {
	return fetchPublicPeopleRecords(team);
}

export async function fetchPublicPerson(slug: string): Promise<PublicPerson | null> {
	return fetchPublicPersonRecord(slug);
}

function publishedContact(value?: string | null) {
	const trimmed = value?.trim();
	if (!trimmed) return null;
	const digits = trimmed.replace(/\D/g, "");
	if (digits === "2348010000000" || digits === "08010000000") return null;
	return trimmed;
}

function toPersonProfile(person: PublicPerson): PersonProfile {
	const fallback = getStaticPersonProfile(person.slug) ?? findStaticPersonProfileByName(person.name);
	return {
		slug: person.slug,
		name: person.name,
		role: person.title,
		team: (person.team as PersonTeam) || "management",
		image: person.portrait?.url
			? {
					src: person.portrait.url,
					width: person.portrait.width ?? 720,
					height: person.portrait.height ?? 1080,
					alt: person.portrait.alt || person.name,
				}
			: {
					src: "/images/placeholders/image-fallback.svg",
					width: 800,
					height: 500,
					alt: person.name,
				},
		bio: person.bio?.trim() || fallback?.bio || "",
		email: publishedContact(person.email) || fallback?.email,
		phone: publishedContact(person.phone) || fallback?.phone,
		ward: person.ward || fallback?.ward,
		highlights: person.highlights?.filter((item) => item.trim()) ?? [],
	};
}

export function toNulgeOfficers(people: PublicPerson[]): NulgeOfficer[] {
	return [...people]
		.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name))
		.map((person) => {
			const name = withNulgeComradePrefix(person.name);
			if (!person.portrait?.url) {
				return {
					name,
					role: person.title,
					image: {
						src: "/images/placeholders/image-fallback.svg",
						width: 800,
						height: 500,
						alt: name,
					},
					portraitPending: true,
				};
			}

			return {
				name,
				role: person.title,
				image: {
					src: person.portrait.url,
					width: person.portrait.width ?? 720,
					height: person.portrait.height ?? 1080,
					alt: person.portrait.alt || name,
				},
			};
		});
}

/** Prefer CMS data when the API has published NULGE officers; else static content. */
export async function resolveNulgeOfficers(): Promise<NulgeOfficer[]> {
	const officers = await resolveNulgeOfficerRecords();
	return officers.length > 0 ? officers : nulgeDirectory.officers;
}

export async function resolvePersonProfile(slug: string): Promise<PersonProfile | null> {
	const fromApi = await fetchPublicPerson(slug);
	if (fromApi) {
		const profile = toPersonProfile(fromApi);
		const fallback = getStaticPersonProfile(slug) ?? findStaticPersonProfileByName(fromApi.name);
		if (!profile.highlights?.length && fallback?.highlights?.length) {
			profile.highlights = fallback.highlights;
		}
		if (!profile.phone && fallback?.phone) profile.phone = fallback.phone;
		if (!profile.email && fallback?.email) profile.email = fallback.email;
		return hasPublicProfile(profile) ? profile : null;
	}

	const fromStatic = getStaticPersonProfile(slug);
	return fromStatic && hasPublicProfile(fromStatic) ? fromStatic : null;
}

export async function listPublicProfileSlugs(): Promise<string[]> {
	const fromApi = await fetchPublicPeople();
	const apiSlugs = fromApi
		.map(toPersonProfile)
		.filter((person) => hasPublicProfile(person))
		.map((person) => person.slug);
	const staticSlugs = listStaticPublicProfiles().map((person) => person.slug);
	return [...new Set([...apiSlugs, ...staticSlugs])];
}

function findApiProfileByName(people: PersonProfile[], name: string) {
	const slug = personSlugFromName(name);
	return people.find((person) => person.slug === slug) ?? people.find((person) => personNamesMatch(person.name, name));
}

export async function resolvePersonProfileHrefByName(name: string): Promise<string | null> {
	const hrefs = await resolvePersonProfileHrefsByNames([name]);
	return hrefs.get(name.trim()) ?? null;
}

/** Resolve public profile hrefs for many display names with a single API fetch. */
export async function resolvePersonProfileHrefsByNames(names: string[]): Promise<Map<string, string>> {
	const unique = [...new Set(names.map((name) => name.trim()).filter(Boolean))];
	const hrefs = new Map<string, string>();
	if (!unique.length) return hrefs;

	const apiProfiles = (await fetchPublicPeople()).map(toPersonProfile).filter((person) => hasPublicProfile(person));

	for (const name of unique) {
		const apiProfile = findApiProfileByName(apiProfiles, name);
		if (apiProfile) {
			hrefs.set(name, personHref(apiProfile.slug));
			continue;
		}

		const staticProfile = findStaticPersonProfileByName(name);
		if (staticProfile && hasPublicProfile(staticProfile)) {
			hrefs.set(name, personHref(staticProfile.slug));
		}
	}

	return hrefs;
}
