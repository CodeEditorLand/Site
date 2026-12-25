import type { BlogPost } from "./Interface/Content/Page/Blog.js";

const DynamicBlogCard = ({ Post }: { Post: BlogPost }) => (
	<article className="StaccatoCard bg-card hover:border-foreground p-6 transition-colors">
		{Post.Tags.length > 0 && (
			<div className="mb-3 flex flex-wrap gap-2">
				{Post.Tags.map((Tag) => (
					<span
						key={Tag}

						className="text-card-foreground bg-[color-mix(in_srgb,var(--CardForeground)_10%,transparent)] px-2 py-0.5 font-mono text-sm font-medium tracking-widest uppercase opacity-70"
					>
						{Tag}
					</span>
				))}
			</div>
		)}
		<h3 className="text-card-foreground mb-2 font-mono text-sm leading-snug font-medium">
			{Post.Title}
		</h3>
		<p className="text-card-foreground mb-4 line-clamp-3 text-sm">
			{Post.Summary}
		</p>
		<div className="text-card-foreground flex items-center justify-between font-mono text-sm">
			<span>{Post.Author}</span>
			<span>{Post.ReadTime} min read</span>
		</div>
	</article>
);

export { DynamicBlogCard };

export default DynamicBlogCard;
