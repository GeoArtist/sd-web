import { useLocale, useTranslations } from "next-intl";
import { BrandName } from "@/components/BrandName/BrandName";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  Tooltip,
  ZoomControl,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import {
  Browser,
  icon,
  LatLngExpression,
  type Map as LeafletMap,
  type Popup as LeafletPopup,
} from "leaflet";
import feather from "@/public/icons/feather.svg";
import { company } from "@/constants/company";

import styles from "./ContactMap.module.scss";

const homePosition: LatLngExpression = [...company.position];
const sizeMarkerIcon = 50;
const IconMarker = icon({
  iconUrl: feather.src,
  iconSize: [sizeMarkerIcon, sizeMarkerIcon],
  iconAnchor: [sizeMarkerIcon / 2, sizeMarkerIcon / 2],
  popupAnchor: [0, -sizeMarkerIcon / 3],
});
const OSM_LINK =
  '<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

/** Leaflet names the button in English and has no option for it. */
function nameCloseButton(popup: LeafletPopup, name: string) {
  popup
    .getElement()
    ?.querySelector(".leaflet-popup-close-button")
    ?.setAttribute("aria-label", name);
}

/** The map takes the focus (its arrow keys move it), so it needs a name. */
function nameMap(map: LeafletMap | null, name: string) {
  map?.getContainer().setAttribute("role", "region");
  map?.getContainer().setAttribute("aria-label", name);
}

export function ContactMap() {
  const t = useTranslations("contact");
  const locale = useLocale();

  return (
    <MapContainer
      ref={(map) => nameMap(map, t("map"))}
      className={styles.map}
      center={homePosition}
      zoom={13}
      // the map spans the page: the wheel must keep scrolling the page over it
      scrollWheelZoom={false}
      // and so must one finger; two fingers move the map
      dragging={!Browser.mobile}
      // replaced by one with names in the language of the page
      zoomControl={false}
    >
      <ZoomControl zoomInTitle={t("zoomIn")} zoomOutTitle={t("zoomOut")} />
      <TileLayer
        attribution={`&copy; ${t("mapCredit", { link: OSM_LINK })}`}
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker
        icon={IconMarker}
        position={homePosition}
        alt={t("office", { name: company.name })}
        eventHandlers={{
          popupopen: ({ popup }) => nameCloseButton(popup, t("popupClose")),
        }}
      >
        <Popup>
          <p className={styles.name}>{company.legalName}</p>
          <p>{company.street}</p>
          <p>
            {company.postalCode} {company.city}
            {locale !== "pl" && `, ${t("country")}`}
          </p>
          <p>
            {t("phone")} {company.phoneLabel}
          </p>
          <span>
            {t("email")} <a href={`mailto:${company.email}`}>{company.email}</a>
          </span>
        </Popup>
        <Tooltip
          className={styles.bold}
          direction="bottom"
          offset={[-sizeMarkerIcon / 9, sizeMarkerIcon / 3.25]}
          opacity={1}
          permanent
        >
          <BrandName />
        </Tooltip>
      </Marker>
    </MapContainer>
  );
}
