import type { MDXComponents } from "mdx/types";

/** Component overrides for MDX case-study files in content/projects/. Styled in Phase 5. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...components };
}
