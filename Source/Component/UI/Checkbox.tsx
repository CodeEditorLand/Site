"use client";

import * as CheckboxPrimitive from "@radix-ui/react-checkbox";

import * as lucide from "lucide-react";

import * as React from "react";

import { cn } from "./Utility";

function Checkbox({
	className,
	...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
	return (
		<CheckboxPrimitive.Root
			data-slot="checkbox"
			className={cn(
				"border-divider peer bg-background focus-visible:border-ring data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground aria-invalid:border-destructive size-4 shrink-0 rounded-none border outline-hidden transition-shadow focus-visible:ring-[1px] focus-visible:ring-[color-mix(in_srgb,var(--Ring)_50%,transparent)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-[color-mix(in_srgb,var(--Destruct)_20%,transparent)]",
				className,
			)}
			{...props}
		>
			<CheckboxPrimitive.Indicator
				data-slot="checkbox-indicator"
				className="flex items-center justify-center text-current transition-none"
			>
				<lucide.Check className="size-3.5" />
			</CheckboxPrimitive.Indicator>
		</CheckboxPrimitive.Root>
	);
}

export { Checkbox };
