import { BlogHeader } from "@/views/BlogView/BlogHeader";

export default function BlogLayout(props: LayoutProps<"/blog">) {
  return (
    <>
      <BlogHeader />
      {props.children}
    </>
  );
}
