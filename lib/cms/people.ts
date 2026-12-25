import { cache } from "react";

import { fetchPublicData } from "@/lib/api/client";
import { toFigmaAsset } from "@/lib/api/images";
import { executiveDirectory, executiveOffice, type ExecutiveMember } from "@/lib/content/executive-council";
import { legislativeDirectory, type LegislativeMember } from "@/lib/content/legislative-house";
import { managementDirectory, type ManagementOfficer } from "@/lib/content/management-team";
import { nulgeDirectory, withNulgeComradePrefix, type NulgeOfficer } from "@/lib/content/nulge-exco";
import { personNamesMatch } from "@/lib/content/people";

import type { PublicPerson } from "./types";

const sortPeople = (people: PublicPerson[]) =>
	[...people].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name));

export const fetchPublicPeopleRecords = cache(async (team?: string) => {
	const query = team ? `?team=${encodeURIComponent(team)}` : "";
	const data = await fetchPublicData<{ people?: PublicPerson[] }>(`/v1/public/people${query}`);
	return data?.people ?? [];
});

export const fetchPublicPersonRecord = cache(async (slug: string) => {
	const data = await fetchPublicData<{ person?: PublicPerson }>(`/v1/public/people/${encodeURIComponent(slug)}`);
	return data?.person ?? null;
});

function portraitFor(person: PublicPerson, fallback?: { src: string; width: number; height: number; alt: string }) {
	return toFigmaAsset(person.portrait, person.name, fallback);
}

function findByName<T extends { name: string }>(items: T[], name: string) {
	return items.find((item) => item.name === name) ?? items.find((item) => personNamesMatch(item.name, name));
}

function publishedPhone(phone?: string | null) {
	const value = phone?.trim();
	if (!value) return null;
	const digits = value.replace(/\D/g, "");
	if (digits === "2348010000000" || digits === "08010000000") return null;
	return value;
}

export const resolveExecutiveDirectory = cache(async () => {
	const people = sortPeople(await fetchPublicPeopleRecords("executive"));
	if (!people.length) {
		return { office: executiveOffice, members: executiveDirectory.members };
	}

	const lead = people.find((person) => person.isLead) ?? people[0];
	const members: ExecutiveMember[] = people
		.filter((person) => person.slug !== lead?.slug)
		.map((person) => {
			const fallback = findByName(executiveDirectory.members, person.name);
			return {
				name: person.name,
				role: person.title,
				image: portraitFor(person, fallback?.image),
				portraitFocus: fallback?.portraitFocus,
			};
		});

	return {
		office: {
			...executiveOffice,
			name: lead?.name ?? executiveOffice.name,
			role: lead?.title ?? executiveOffice.role,
			image: lead ? portraitFor(lead, executiveOffice.image) : executiveOffice.image,
			email: lead?.email || executiveOffice.email,
		},
		members: members.length ? members : executiveDirectory.members,
	};
});

export const resolveLegislativeMembers = cache(async () => {
	const people = sortPeople(await fetchPublicPeopleRecords("council"));
	if (!people.length) return legislativeDirectory.members;

	return people.map((person) => {
		const fallback = findByName(legislativeDirectory.members, person.name);
		const member: LegislativeMember = {
			name: person.name,
			role: person.title,
			image: portraitFor(person, fallback?.image),
			portraitFocus: fallback?.portraitFocus,
		};
		const phone = publishedPhone(person.phone) || fallback?.phone;
		if (phone) member.phone = phone;
		return member;
	});
});

export const resolveManagementOfficers = cache(async () => {
	const people = sortPeople(await fetchPublicPeopleRecords("management"));
	if (!people.length) return managementDirectory.officers;

	return people.map((person) => {
		const fallback = findByName(managementDirectory.officers, person.name) as ManagementOfficer | undefined;
		const officer: ManagementOfficer = {
			name: person.name,
			role: person.title,
			image: portraitFor(person, fallback?.image),
			portraitFocus: fallback?.portraitFocus,
		};
		const phone = publishedPhone(person.phone) || fallback?.phone;
		if (phone) officer.phone = phone;
		return officer;
	});
});

export const resolveNulgeOfficerRecords = cache(async () => {
	const people = sortPeople(await fetchPublicPeopleRecords("nulge"));
	if (!people.length) return nulgeDirectory.officers;

	return people.map((person) => {
		const name = withNulgeComradePrefix(person.name);
		const fallback = (findByName(nulgeDirectory.officers, name) ?? findByName(nulgeDirectory.officers, person.name)) as NulgeOfficer | undefined;
		if (!person.portrait?.url && !fallback?.image) {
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
			} satisfies NulgeOfficer;
		}

		return {
			name,
			role: person.title,
			image: portraitFor(person, fallback?.image),
			portraitPending: !person.portrait?.url && Boolean(fallback?.portraitPending),
			portraitFocus: fallback?.portraitFocus,
		} satisfies NulgeOfficer;
	});
});
