import { ServiceLayoutView } from "@/views/ServiceLayoutView/ServiceLayoutView";

export default function OfferLayout(props: LayoutProps<"/[locale]/oferta">) {
  return <ServiceLayoutView>{props.children}</ServiceLayoutView>;
}
