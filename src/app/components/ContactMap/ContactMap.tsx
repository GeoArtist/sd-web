import { BrandName } from "@/components/BrandName/BrandName";
import { MapContainer, TileLayer, Marker, Popup, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { icon, LatLngExpression } from "leaflet";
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
const popupDescription = (
  <>
    <p className={styles.name}>{company.legalName}</p>
    <p>{company.street}</p>
    <p>
      {company.postalCode} {company.city}
    </p>
    <p>tel. {company.phoneLabel}</p>
    <span>
      {" "}
      e-mail: <a href={`mailto:${company.email}`}>{company.email}</a>
    </span>
  </>
);

export function ContactMap() {
  return (
    <MapContainer
      className={styles.map}
      center={homePosition}
      zoom={13}
      // the map spans the page: the wheel must keep scrolling the page over it
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker
        icon={IconMarker}
        position={homePosition}
        alt={`Siedziba ${company.name}`}
      >
        <Popup>{popupDescription}</Popup>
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
