var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_provincia_ICA_1 = new ol.format.GeoJSON();
var features_provincia_ICA_1 = format_provincia_ICA_1.readFeatures(json_provincia_ICA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_provincia_ICA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_provincia_ICA_1.addFeatures(features_provincia_ICA_1);
var lyr_provincia_ICA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_provincia_ICA_1, 
                style: style_provincia_ICA_1,
                popuplayertitle: 'provincia_ICA',
                interactive: true,
    title: 'provincia_ICA<br />\
    <img src="styles/legend/provincia_ICA_1_0.png" /> CHINCHA<br />\
    <img src="styles/legend/provincia_ICA_1_1.png" /> ICA<br />\
    <img src="styles/legend/provincia_ICA_1_2.png" /> NAZCA<br />\
    <img src="styles/legend/provincia_ICA_1_3.png" /> PALPA<br />\
    <img src="styles/legend/provincia_ICA_1_4.png" /> PISCO<br />' });
var format_rios_quebradas_2 = new ol.format.GeoJSON();
var features_rios_quebradas_2 = format_rios_quebradas_2.readFeatures(json_rios_quebradas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rios_quebradas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rios_quebradas_2.addFeatures(features_rios_quebradas_2);
var lyr_rios_quebradas_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rios_quebradas_2, 
                style: style_rios_quebradas_2,
                popuplayertitle: 'rios_quebradas',
                interactive: true,
    title: 'rios_quebradas<br />\
    <img src="styles/legend/rios_quebradas_2_0.png" /> Quebrada Húmeda<br />\
    <img src="styles/legend/rios_quebradas_2_1.png" /> Quebrada Seca<br />\
    <img src="styles/legend/rios_quebradas_2_2.png" /> Río Principal<br />\
    <img src="styles/legend/rios_quebradas_2_3.png" /> Río Secundario<br />' });
var format_colegios_icalistado_iiee_3 = new ol.format.GeoJSON();
var features_colegios_icalistado_iiee_3 = format_colegios_icalistado_iiee_3.readFeatures(json_colegios_icalistado_iiee_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_colegios_icalistado_iiee_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_colegios_icalistado_iiee_3.addFeatures(features_colegios_icalistado_iiee_3);
var lyr_colegios_icalistado_iiee_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_colegios_icalistado_iiee_3, 
                style: style_colegios_icalistado_iiee_3,
                popuplayertitle: 'colegios_icalistado_iiee',
                interactive: true,
    title: 'colegios_icalistado_iiee<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_1.png" /> Básica Alternativa - Inicial e Intermedio<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_2.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_3.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_4.png" /> Básica Especial - PRITE<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_5.png" /> Escuela Superior Pedagógica<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_6.png" /> Inicial - Cuna<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_7.png" /> Inicial - Cuna Jardín<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_8.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_9.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_10.png" /> Instancia de Apoyo<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_11.png" /> Primaria<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_12.png" /> Secundaria<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_13.png" /> Superior Formación Artística<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_14.png" /> Superior Pedagógica<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_15.png" /> Superior Tecnológica<br />\
    <img src="styles/legend/colegios_icalistado_iiee_3_16.png" /> Técnico Productiva - CETPRO<br />' });
var format_rvd_eje_4 = new ol.format.GeoJSON();
var features_rvd_eje_4 = format_rvd_eje_4.readFeatures(json_rvd_eje_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rvd_eje_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rvd_eje_4.addFeatures(features_rvd_eje_4);
var lyr_rvd_eje_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rvd_eje_4, 
                style: style_rvd_eje_4,
                popuplayertitle: 'rvd_eje',
                interactive: true,
    title: 'rvd_eje<br />\
    <img src="styles/legend/rvd_eje_4_0.png" /> Afirmado<br />\
    <img src="styles/legend/rvd_eje_4_1.png" /> Pavimento Asfaltico<br />\
    <img src="styles/legend/rvd_eje_4_2.png" /> Pavimento de Concreto<br />\
    <img src="styles/legend/rvd_eje_4_3.png" /> Proyectado<br />\
    <img src="styles/legend/rvd_eje_4_4.png" /> Sin Afirmar<br />\
    <img src="styles/legend/rvd_eje_4_5.png" /> Trocha Carrozable<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_provincia_ICA_1.setVisible(true);lyr_rios_quebradas_2.setVisible(true);lyr_colegios_icalistado_iiee_3.setVisible(true);lyr_rvd_eje_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_provincia_ICA_1,lyr_rios_quebradas_2,lyr_colegios_icalistado_iiee_3,lyr_rvd_eje_4];
lyr_provincia_ICA_1.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'nombre de provincias ', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'superficie en hectareas', 'WIKI': 'web de informacion ', 'IMAGEN': 'imagen referencial', 'VIDEO': 'video informativo', });
lyr_rios_quebradas_2.set('fieldAliases', {'fid': 'fid', 'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_colegios_icalistado_iiee_3.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_rvd_eje_4.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_provincia_ICA_1.set('fieldImages', {'fid': 'Hidden', 'COUNT': 'Hidden', 'FIRST_IDPR': 'Hidden', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'Hidden', 'LAST_DCTO': 'Hidden', 'LAST_LEY': 'Hidden', 'FIRST_FECH': 'Hidden', 'LAST_FECHA': 'Hidden', 'MIN_SHAPE_': 'Hidden', 'ha': 'TextEdit', 'WIKI': 'TextEdit', 'IMAGEN': 'TextEdit', 'VIDEO': 'TextEdit', });
lyr_rios_quebradas_2.set('fieldImages', {'fid': 'Hidden', 'Rasgo_Prin': 'TextEdit', 'Rasgo_Secu': 'TextEdit', 'Nombre': 'TextEdit', 'Longitud': 'TextEdit', });
lyr_colegios_icalistado_iiee_3.set('fieldImages', {'fid': 'Hidden', 'Código Modular': 'Hidden', 'Anexo': 'Hidden', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'Hidden', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'Hidden', 'DRE / UGEL': 'Hidden', 'Centro Poblado': 'TextEdit', 'Código Centro Poblado': 'TextEdit', 'Código Local': 'Hidden', 'Dirección': 'Hidden', 'Nivel / Modalidad': 'Hidden', 'Gestion / Dependencia': 'Hidden', 'Altitud': 'TextEdit', 'Fuente de coordenadas': 'TextEdit', });
lyr_rvd_eje_4.set('fieldImages', {'fid': 'Hidden', 'RODADURA': 'TextEdit', 'COD_DS11': 'Hidden', 'COD_DS12': 'Hidden', 'TRAY_DS12': 'Hidden', 'TRAY_DS11': 'Hidden', 'UBIGEO': 'Hidden', 'DEP': 'Hidden', 'PROV': 'Hidden', 'COD_DEP': 'Hidden', 'COD_PROV': 'Hidden', 'LONG_KM': 'TextEdit', 'OBS': 'Hidden', 'SENTIDO': 'Hidden', 'BASE': 'Hidden', 'DATA': 'Hidden', 'FECHA_ACTU': 'Hidden', 'FUENTE': 'Hidden', 'COD_RODADU': 'Hidden', 'NOMBDIST': 'Hidden', 'CAPITAL': 'Hidden', });
lyr_provincia_ICA_1.set('fieldLabels', {'NOMBPROV': 'inline label - always visible', 'ha': 'inline label - always visible', 'WIKI': 'inline label - always visible', 'IMAGEN': 'inline label - always visible', 'VIDEO': 'inline label - always visible', });
lyr_rios_quebradas_2.set('fieldLabels', {'Rasgo_Prin': 'inline label - always visible', 'Rasgo_Secu': 'inline label - always visible', 'Nombre': 'inline label - always visible', 'Longitud': 'inline label - always visible', });
lyr_colegios_icalistado_iiee_3.set('fieldLabels', {'Nombre de SS.EE.': 'inline label - always visible', 'Departamento': 'inline label - always visible', 'Provincia': 'inline label - always visible', 'Distrito': 'inline label - always visible', 'Centro Poblado': 'inline label - always visible', 'Código Centro Poblado': 'inline label - always visible', 'Altitud': 'inline label - always visible', 'Fuente de coordenadas': 'inline label - always visible', });
lyr_rvd_eje_4.set('fieldLabels', {'RODADURA': 'inline label - always visible', 'LONG_KM': 'inline label - always visible', });
lyr_rvd_eje_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});