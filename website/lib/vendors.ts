export type VendorId =
  | "hoteldo"
  | "azabache"
  | "ruta-maya"
  | "exoticca"
  | "mega-travel";

export type VendorStatus =
  | "partner_xml_awaiting_credentials"
  | "b2b_portal_no_public_api"
  | "iframe_embed"
  | "affiliate_redirect_only";

export type VendorAdapter = {
  id: VendorId;
  name: string;
  status: VendorStatus;
  publicApi: false;
  notes: string;
};

export const vendors: VendorAdapter[] = [
  {
    id: "hoteldo",
    name: "HotelDO",
    status: "partner_xml_awaiting_credentials",
    publicApi: false,
    notes:
      "SOAP/XML for certified B2B partners. No self-serve public docs. Need agency credentials.",
  },
  {
    id: "azabache",
    name: "Azabache",
    status: "b2b_portal_no_public_api",
    publicApi: false,
    notes: "portal.azabache.travel. Affiliation via commercial. Ask for XML if offered.",
  },
  {
    id: "ruta-maya",
    name: "Ruta Maya Travel",
    status: "partner_xml_awaiting_credentials",
    publicApi: false,
    notes: "SUR 4. Partner terms mention XML. No public developer portal.",
  },
  {
    id: "mega-travel",
    name: "Mega Travel",
    status: "iframe_embed",
    publicApi: false,
    notes: "Mega Conexión iframes for affiliated agencies. No public booking API.",
  },
  {
    id: "exoticca",
    name: "Exoticca",
    status: "affiliate_redirect_only",
    publicApi: false,
    notes: "Awin/FlexOffers affiliate. Guest books on exoticca.com. Not a catalog API.",
  },
];
