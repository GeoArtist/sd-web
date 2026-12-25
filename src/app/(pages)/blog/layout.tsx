import { PageHeader } from "@/components/PageHeader/PageHeader";

export default function BlogLayout(props: LayoutProps<"/blog">) {
  return (
    <>
      <PageHeader title="Blog" art="blog" />
      {props.children}
    </>
  );
}
