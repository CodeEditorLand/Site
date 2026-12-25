import * as React from "react";

import { cn } from "./Utility";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
	return (
		<textarea
			data-slot="textarea"
			className={cn(
				"flat border-input bg-background placeholder:text-muted-foreground focus-visible:border-ring aria-invalid:border-destructive flex field-sizing-content min-h-16 w-full resize-none border px-3 py-2 text-base outline-hidden transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:ring-[color-mix(in_srgb,var(--Ring)_50%,transparent)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-[color-mix(in_srgb,var(--Destruct)_20%,transparent)]",
				className,
			)}
			{...props}
		/>
	);
}

export { Textarea };
