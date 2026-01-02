import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { MapPin } from "lucide-react";
import { GoogleMap, Marker, InfoWindow, useLoadScript } from "@react-google-maps/api";

// ================================
// SEARCH IMMO — APPLICATION FINALE
// Carte Google Maps — Pins par ZONE
// ================================

const mapContainerStyle = {
  width: "100%",
  height: "500px",
};

const center = { lat: 43.71, lng: 7.26 };

const data = [
  {
    zone: "Littoral & Urbain",
    communes: ["Nice", "Cagnes-sur-Mer", "Saint-Laurent-du-Var"],
    agences: ["L&B Immobilier", "Maison Quatre", "Century 21", "ERA", "Orpi"],
    position: { lat: 43.7102, lng: 7.2620 },
  },
  {
    zone: "Collines Cagnoises",
    communes: ["Haut-de-Cagnes", "La Gaude"],
    agences: ["Agence des Baous", "Minassian Estate", "Fusini Immobilier"],
    position: { lat: 43.722, lng: 7.145 },
  },
  {
    zone: "Moyen Pays – Baous",
    communes: ["Saint-Jeannet", "Gattières", "Carros"],
    agences: ["Saint-Jeannet Immobilier", "Agence des Baous", "Fusini Immobilier", "Orpi Contesso"],
    position: { lat: 43.748, lng: 7.172 },
  },
  {
    zone: "Vence & Villages",
    communes: ["Vence", "Saint-Paul-de-Vence", "Tourrettes-sur-Loup"],
    agences: ["Vence Immo", "Saint Paul Properties", "Real Immobilier 06"],
    position: { lat: 43.722, lng: 7.112 },
  },
  {
    zone: "Pays Grassois",
    communes: ["Grasse", "Opio", "Châteauneuf-Grasse"],
    agences: ["Cabinet Roulland", "ERA", "Orpi", "Laforêt"],
    position: { lat: 43.658, lng: 6.923 },
  },
  {
    zone: "Arrière-Pays & Vallées",
    communes: ["Levens", "Contes", "Roquebillière"],
    agences: ["Agence du Mercantour", "Provençalpes Immobilier", "Vésubie Immo"],
    position: { lat: 43.86, lng: 7.31 },
  },
];

export default function SearchImmoApp() {
  const [search, setSearch] = useState("");
  const [zoneFilter, setZoneFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "VOTRE_CLE_GOOGLE_MAPS_ICI",
  });

  const filteredData = data.filter((item) => {
    const matchZone = zoneFilter === "all" || item.zone === zoneFilter;
    const matchSearch =
      item.zone.toLowerCase().includes(search.toLowerCase()) ||
      item.communes.join(" ").toLowerCase().includes(search.toLowerCase()) ||
      item.agences.join(" ").toLowerCase().includes(search.toLowerCase());
    return matchZone && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Search Immo</h1>
        <p className="text-muted-foreground">
          Cartographie immobilière personnelle — Nice & arrière-pays
        </p>
      </header>

      {/* Filtres */}
      <div className="flex flex-col md:flex-row gap-4">
        <Input
          placeholder="Rechercher une zone, commune ou agence…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select onValueChange={setZoneFilter} defaultValue="all">
          <SelectTrigger className="md:w-64">
            <SelectValue placeholder="Filtrer par zone" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les zones</SelectItem>
            {data.map((z) => (
              <SelectItem key={z.zone} value={z.zone}>{z.zone}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="carte" className="w-full">
        <TabsList>
          <TabsTrigger value="carte">Carte Google Maps</TabsTrigger>
          <TabsTrigger value="tableau">Vue tableau</TabsTrigger>
        </TabsList>

        {/* CARTE GOOGLE MAPS */}
        <TabsContent value="carte">
          {isLoaded && (
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              zoom={9}
              center={center}
            >
              {filteredData.map((item) => (
                <Marker
                  key={item.zone}
                  position={item.position}
                  onClick={() => setSelected(item)}
                />
              ))}

              {selected && (
                <InfoWindow
                  position={selected.position}
                  onCloseClick={() => setSelected(null)}
                >
                  <div className="space-y-1">
                    <h3 className="font-semibold">{selected.zone}</h3>
                    <p className="text-sm"><strong>Communes :</strong> {selected.communes.join(", ")}</p>
                    <p className="text-sm"><strong>Agences :</strong> {selected.agences.join(", ")}</p>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          )}
        </TabsContent>

        {/* TABLEAU */}
        <TabsContent value="tableau">
          <div className="grid gap-4">
            {filteredData.map((item, index) => (
              <Card key={index}>
                <CardContent className="p-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold">{item.zone}</h3>
                  </div>
                  <p className="text-sm">Communes : {item.communes.join(", ")}</p>
                  <p className="text-sm">Agences : {item.agences.join(", ")}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
