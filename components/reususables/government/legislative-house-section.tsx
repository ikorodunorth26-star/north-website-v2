import Link from "next/link";

import { LocalImage } from "@/components/reususables/site";
import { legislativeChamber, legislativeDirectory, type LegislativeMember } from "@/lib/content/legislative-house";
import { personProfileCopy } from "@/lib/content/people";
import { cn } from "@/lib/utils";

import PersonPhoneLink from "./person-phone-link";
import PersonProfileChip from "./person-profile-chip";

const LegislativeMemberCard = ({ member, profileHref }: { member: LegislativeMember; profileHref?: string }) => {
	const identity = (
		<>
			<h3 className="text-xl font-medium leading-7 text-council-green lg:text-[21px] lg:leading-7">{member.name}</h3>
			<p className="text-xs font-medium uppercase tracking-[0.04em] text-council-gold">{member.role}</p>
		</>
	);

	return (
		<article className="flex h-full flex-col gap-4 rounded-[20px] bg-council-card p-3">
			<div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-council-image">
				{profileHref ? (
					<Link
						href={profileHref}
						aria-label={`${member.name}, ${personProfileCopy.viewProfile}`}
						className="absolute inset-0 block focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-council-lime">
						<LocalImage
							src={member.image.src}
							alt={member.image.alt}
							className="absolute inset-0"
							imageClassName={cn("object-cover", member.portraitFocus ?? "object-[center_12%]")}
							sizes="(min-width: 1024px) 387px, (min-width: 600px) 50vw, 100vw"
						/>
					</Link>
				) : (
					<LocalImage
						src={member.image.src}
						alt={member.image.alt}
						className="absolute inset-0"
						imageClassName={cn("object-cover", member.portraitFocus ?? "object-[center_12%]")}
						sizes="(min-width: 1024px) 387px, (min-width: 600px) 50vw, 100vw"
					/>
				)}
				{member.phone ? <PersonPhoneLink phone={member.phone} /> : null}
				{profileHref ? <PersonProfileChip href={profileHref} /> : null}
			</div>
			<div className="flex flex-col gap-2.5 px-3 pb-2">
				{profileHref ? (
					<Link href={profileHref} className="flex flex-col gap-2.5 rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-green">
						{identity}
					</Link>
				) : (
					identity
				)}
			</div>
		</article>
	);
};

type LegislativeHouseSectionProps = {
	profileHrefs?: Map<string, string>;
	members?: LegislativeMember[];
	overview?: typeof legislativeChamber;
	directoryTitle?: string;
	directoryDescription?: string;
};

const LegislativeHouseSection = ({
	profileHrefs,
	members = legislativeDirectory.members,
	overview = legislativeChamber,
	directoryTitle = legislativeDirectory.title,
	directoryDescription = legislativeDirectory.description,
}: LegislativeHouseSectionProps) => {
	return (
		<>
			<section className="bg-[#ece8db] py-16">
				<div className="mx-auto flex w-full max-w-council flex-col gap-10 px-5 md:px-10 min-[1408px]:px-0">
					<p className="inline-flex w-fit items-center rounded-[32px] bg-white px-6 py-3.5 text-base font-medium text-council-green">{overview.eyebrow}</p>
					<div className="flex max-w-[640px] flex-col gap-4">
						<h2 className="text-[32px] font-medium leading-10 text-council-green sm:text-[40px] lg:text-[46px] lg:leading-[56px]">{overview.heading}</h2>
						<p className="text-lg font-medium leading-7 text-council-subtle lg:text-xl lg:leading-8">{overview.description}</p>
					</div>
					<ul className="grid gap-8 lg:grid-cols-3 lg:gap-10">
						{overview.responsibilities.map((item) => (
							<li key={item.title} className="max-w-[400px]">
								<h3 className="text-2xl font-medium leading-9 text-council-green">{item.title}</h3>
								<p className="mt-3 text-lg font-medium leading-7 text-council-subtle">{item.description}</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="bg-background py-16">
				<div className="mx-auto w-full max-w-council px-5 md:px-10 min-[1408px]:px-0">
					<div className="max-w-[618px]">
						<h2 className="text-[32px] font-medium leading-10 text-council-green sm:text-[42px] sm:leading-[48px] lg:text-[52px] lg:leading-[60px]">{directoryTitle}</h2>
						<p className="mt-4 max-w-[570px] text-lg font-medium leading-7 text-council-subtle">{directoryDescription}</p>
					</div>
					{members.length ? (
						<ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
							{members.map((member) => (
								<li key={member.name}>
									<LegislativeMemberCard member={member} profileHref={profileHrefs?.get(member.name)} />
								</li>
							))}
						</ul>
					) : (
						<p className="mt-8 rounded-[20px] bg-card p-8 text-council-subtle">No legislative members are listed right now.</p>
					)}
				</div>
			</section>
		</>
	);
};

export default LegislativeHouseSection;
