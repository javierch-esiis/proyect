var map = L.map('map', {
center: [-17.653203160069907, -71.33727393152589],
zoom: 16,
minZoom: 5,
maxZoom: 20,
//maxBounds: [[-17.8681,-71.5245], [-15.9593,-69.9777]]
});
var basemapOSM = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
attribution: '&copy; <ahref="http://osm.org/copyright"> OpenStreetMap</a> contributor'
});
basemapOSM.addTo(map);

//var googlesat =	L.tileLayer('http://(s).google,cDfTl/vt/Iyrs=s&x-(x)&y=(y)&z=(z)',{maxZoom : 20, subdomains :['mto','mt1','mt2','mt3']});
//googlesat.addTo(map);

var googleSat = L.tileLayer('https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', { maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2', 'mt3']});
googleSat.addTo(map);

var googleTerrain = L.tileLayer('https://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', { maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
        attribution: '&copy; Google' });
        googleTerrain.addTo(map);

        // añadiendo capa wms
var wmsUrl = 'https://www.idep.gob.pe/geoportal/services/IMAGENES/ORTOFOTO_ILO/MapServer/WMSServer?';
var ortoilo = L.tileLayer.wms(wmsUrl, {
layers: '0', // Ortomosaico de Ilo
format: 'image/png',
transparent: true
});
ortoilo.addTo(map);


var bancos = L.tileLayer.wms("http://localhost:8080/geoserver/proyecto_ilo_geoserver/wms?", {
layers: "proyecto_ilo_geoserver:bancos_ilo", //gisweb:centros educativos 
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
bancos.addTo(map);

var colegios = L.tileLayer.wms("http://localhost:8080/geoserver/proyecto_ilo_geoserver/wms?", {
layers: "proyecto_ilo_geoserver:colegios_ilo", //gisweb:centros educativos 
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
colegios.addTo(map);

var farmacias = L.tileLayer.wms("http://localhost:8080/geoserver/proyecto_ilo_geoserver/wms?", {
layers: "proyecto_ilo_geoserver:farmacias_ilo", //gisweb:centros educativos 
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
farmacias.addTo(map);

var hospital = L.tileLayer.wms("http://localhost:8080/geoserver/proyecto_ilo_geoserver/wms?", {
layers: "proyecto_ilo_geoserver:hospitales_ilo", //gisweb:centros educativos 
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
hospital.addTo(map);

var mercados = L.tileLayer.wms("http://localhost:8080/geoserver/proyecto_ilo_geoserver/wms?", {
layers: "proyecto_ilo_geoserver:mercados_ilo", //gisweb:centros educativos 
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
mercados.addTo(map);

//CONTROL DE CAPAS PARA LOS MAPAS
var baseMaps = {
"OSM": basemapOSM,
"SATELITE":googleSat,
"TERRAIN":googleTerrain,
"ORTOMOSAICO":ortoilo
};
// CONTROL DE CAPAS PARA LAS CAPAS QUE HEMOS TRABAJADO
var overlayMaps = {
"BANCOS": bancos,
"COLEGIOS":colegios,
"FARMACIAS":farmacias,
"HOSPITALES":hospital,
"MERCADOS":mercados
};
L.control.layers(baseMaps, overlayMaps,{
position: 'topright', // 'topleft', 'bottomleft', 'bottomright'
collapsed: false // true
}).addTo(map);

//control de escala
L.control.scale({
imperial: false
}).addTo(map);

