"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

type LocalImageProps = {
	src: string;
	alt: string;
	className?: string;
	imageClassName?: string;
	sizes?: string;
	priority?: boolean;
	loading?: "eager" | "lazy";
};

const fallbackImage = "/images/placeholders/image-fallback.svg";

const isRemoteSrc = (value: string) => value.startsWith("https://") || value.startsWith("http://");

const LocalImage = ({ src, alt, className, imageClassName, sizes = "100vw", priority = false, loading }: LocalImageProps) => {
	const [failed, setFailed] = useState(false);
	const resolvedSrc = failed ? fallbackImage : src;

	return (
		<div className={cn("relative overflow-hidden bg-council-image", className)}>
			<Image
				src={resolvedSrc}
				alt={alt}
				fill
				priority={priority}
				loading={priority ? undefined : loading}
				sizes={sizes}
				unoptimized={isRemoteSrc(resolvedSrc)}
				className={cn("object-cover", imageClassName)}
				onError={() => setFailed(true)}
			/>
		</div>
	);
};

export default LocalImage;
