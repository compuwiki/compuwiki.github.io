declare module "*.scss" {
  const content: string
  export = content
}

// dom custom event
interface CustomEventMap {
  nav: CustomEvent<{ url: FullSlug }>
  themechange: CustomEvent<{ theme: "light" | "dark" }>
}

declare const fetchData: Promise<ContentIndex>

// micromorph ships types that its package.json "exports" does not point to
declare module "micromorph" {
  export default function micromorph(from: Node, to: Node): Promise<void>
}
