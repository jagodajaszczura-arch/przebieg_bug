var wms_layers = [];

var format_SIPprojektbug_0 = new ol.format.GeoJSON();
var features_SIPprojektbug_0 = format_SIPprojektbug_0.readFeatures(json_SIPprojektbug_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SIPprojektbug_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SIPprojektbug_0.addFeatures(features_SIPprojektbug_0);
var lyr_SIPprojektbug_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SIPprojektbug_0, 
                style: style_SIPprojektbug_0,
                popuplayertitle: 'SIPprojekt — bug',
                interactive: true,
                title: '<img src="styles/legend/SIPprojektbug_0.png" /> SIPprojekt — bug'
            });
var format_SIPprojektrzeka_wybrana_Clip_Clip_1 = new ol.format.GeoJSON();
var features_SIPprojektrzeka_wybrana_Clip_Clip_1 = format_SIPprojektrzeka_wybrana_Clip_Clip_1.readFeatures(json_SIPprojektrzeka_wybrana_Clip_Clip_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SIPprojektrzeka_wybrana_Clip_Clip_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SIPprojektrzeka_wybrana_Clip_Clip_1.addFeatures(features_SIPprojektrzeka_wybrana_Clip_Clip_1);
var lyr_SIPprojektrzeka_wybrana_Clip_Clip_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SIPprojektrzeka_wybrana_Clip_Clip_1, 
                style: style_SIPprojektrzeka_wybrana_Clip_Clip_1,
                popuplayertitle: 'SIPprojekt — rzeka_wybrana_Clip_Clip',
                interactive: true,
                title: '<img src="styles/legend/SIPprojektrzeka_wybrana_Clip_Clip_1.png" /> SIPprojekt — rzeka_wybrana_Clip_Clip'
            });
var format_SIPprojektbug__2 = new ol.format.GeoJSON();
var features_SIPprojektbug__2 = format_SIPprojektbug__2.readFeatures(json_SIPprojektbug__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SIPprojektbug__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SIPprojektbug__2.addFeatures(features_SIPprojektbug__2);
var lyr_SIPprojektbug__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SIPprojektbug__2, 
                style: style_SIPprojektbug__2,
                popuplayertitle: 'SIPprojekt — bug_',
                interactive: true,
                title: '<img src="styles/legend/SIPprojektbug__2.png" /> SIPprojekt — bug_'
            });
var format_SIPprojektsiata_heksnowa_3 = new ol.format.GeoJSON();
var features_SIPprojektsiata_heksnowa_3 = format_SIPprojektsiata_heksnowa_3.readFeatures(json_SIPprojektsiata_heksnowa_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SIPprojektsiata_heksnowa_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SIPprojektsiata_heksnowa_3.addFeatures(features_SIPprojektsiata_heksnowa_3);
var lyr_SIPprojektsiata_heksnowa_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SIPprojektsiata_heksnowa_3, 
                style: style_SIPprojektsiata_heksnowa_3,
                popuplayertitle: 'SIPprojekt — siata_heksnowa',
                interactive: true,
                title: '<img src="styles/legend/SIPprojektsiata_heksnowa_3.png" /> SIPprojekt — siata_heksnowa'
            });
var format_SIPprojektbug_3przebiegin_4 = new ol.format.GeoJSON();
var features_SIPprojektbug_3przebiegin_4 = format_SIPprojektbug_3przebiegin_4.readFeatures(json_SIPprojektbug_3przebiegin_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SIPprojektbug_3przebiegin_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SIPprojektbug_3przebiegin_4.addFeatures(features_SIPprojektbug_3przebiegin_4);
var lyr_SIPprojektbug_3przebiegin_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SIPprojektbug_3przebiegin_4, 
                style: style_SIPprojektbug_3przebiegin_4,
                popuplayertitle: 'SIPprojekt — bug_3przebiegin',
                interactive: true,
                title: '<img src="styles/legend/SIPprojektbug_3przebiegin_4.png" /> SIPprojekt — bug_3przebiegin'
            });
var format_SIPprojektbug_Vmap_5 = new ol.format.GeoJSON();
var features_SIPprojektbug_Vmap_5 = format_SIPprojektbug_Vmap_5.readFeatures(json_SIPprojektbug_Vmap_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SIPprojektbug_Vmap_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SIPprojektbug_Vmap_5.addFeatures(features_SIPprojektbug_Vmap_5);
var lyr_SIPprojektbug_Vmap_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SIPprojektbug_Vmap_5, 
                style: style_SIPprojektbug_Vmap_5,
                popuplayertitle: 'SIPprojekt — bug_Vmap',
                interactive: true,
                title: '<img src="styles/legend/SIPprojektbug_Vmap_5.png" /> SIPprojekt — bug_Vmap'
            });

lyr_SIPprojektbug_0.setVisible(true);lyr_SIPprojektrzeka_wybrana_Clip_Clip_1.setVisible(true);lyr_SIPprojektbug__2.setVisible(true);lyr_SIPprojektsiata_heksnowa_3.setVisible(true);lyr_SIPprojektbug_3przebiegin_4.setVisible(true);lyr_SIPprojektbug_Vmap_5.setVisible(true);
var layersList = [lyr_SIPprojektbug_0,lyr_SIPprojektrzeka_wybrana_Clip_Clip_1,lyr_SIPprojektbug__2,lyr_SIPprojektsiata_heksnowa_3,lyr_SIPprojektbug_3przebiegin_4,lyr_SIPprojektbug_Vmap_5];
lyr_SIPprojektbug_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_SIPprojektrzeka_wybrana_Clip_Clip_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'gridcode': 'gridcode', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'pole_rzeka2': 'pole_rzeka2', });
lyr_SIPprojektbug__2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'rzeka3_pole': 'rzeka3 pole', });
lyr_SIPprojektsiata_heksnowa_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'GRID_ID': 'GRID_ID', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'proc_vmap': 'PERCENTAGE', 'proc_bug': 'PERCENTAGE', 'proc_rzekawybranaclip': 'PERCENTAGE', 'zmiana1': 'zmiana1', 'zmiana2': 'zmiana2', });
lyr_SIPprojektbug_3przebiegin_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'FID_bug_Vmap': 'FID_bug_Vmap', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID': 'ID', 'rzeka1_pole': 'rzeka1_pole', 'FID_bug_': 'FID_bug_', 'Id_1': 'Id', 'rzeka3_pole': 'rzeka3 pole', 'FID_rzeka_wybrana_Clip_Clip': 'FID_rzeka_wybrana_Clip_Clip', 'Id_12': 'Id', 'gridcode': 'gridcode', 'pole_rzeka2': 'pole_rzeka2', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_SIPprojektbug_Vmap_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID': 'ID', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'rzeka1_pole': 'rzeka1_pole', });
lyr_SIPprojektbug_0.set('fieldImages', {'OBJECTID': '', 'Id': '', 'Shape_Length': '', 'Shape_Area': '', });
lyr_SIPprojektrzeka_wybrana_Clip_Clip_1.set('fieldImages', {'OBJECTID': '', 'Id': '', 'gridcode': '', 'Shape_Length': '', 'Shape_Area': '', 'pole_rzeka2': '', });
lyr_SIPprojektbug__2.set('fieldImages', {'OBJECTID': '', 'Id': '', 'Shape_Length': '', 'Shape_Area': '', 'rzeka3_pole': '', });
lyr_SIPprojektsiata_heksnowa_3.set('fieldImages', {'OBJECTID': '', 'GRID_ID': '', 'Shape_Length': '', 'Shape_Area': '', 'proc_vmap': '', 'proc_bug': '', 'proc_rzekawybranaclip': '', 'zmiana1': '', 'zmiana2': '', });
lyr_SIPprojektbug_3przebiegin_4.set('fieldImages', {'OBJECTID': '', 'FID_bug_Vmap': '', 'DLUG_BRZEG': '', 'DLUGOSC': '', 'DOKLADNOSC': '', 'DOSTEPNOSC': '', 'GLEBOKOSC': '', 'ISTNIENIE': '', 'KAT_HYDRO': '', 'KAT_PLYWU': '', 'KAT_POJEMN': '', 'KAT_POLOZ': '', 'KAT_WODY': '', 'NAJW_WYS': '', 'NAZWA': '', 'OBIEKT': '', 'OPR_UPUST': '', 'OPR_ZBURZ': '', 'POCH_HYDRO': '', 'PRED_PRZEP': '', 'SREDNIA_GL': '', 'STAT_EKSPL': '', 'SZEROKOSC': '', 'TAJNOSC': '', 'TYP_AKWED': '', 'TYP_WYBRZ': '', 'ZN_ORIENT': '', 'POWIERZCHN': '', 'ID': '', 'rzeka1_pole': '', 'FID_bug_': '', 'Id_1': '', 'rzeka3_pole': '', 'FID_rzeka_wybrana_Clip_Clip': '', 'Id_12': '', 'gridcode': '', 'pole_rzeka2': '', 'Shape_Length': '', 'Shape_Area': '', });
lyr_SIPprojektbug_Vmap_5.set('fieldImages', {'OBJECTID': '', 'DLUG_BRZEG': '', 'DLUGOSC': '', 'DOKLADNOSC': '', 'DOSTEPNOSC': '', 'GLEBOKOSC': '', 'ISTNIENIE': '', 'KAT_HYDRO': '', 'KAT_PLYWU': '', 'KAT_POJEMN': '', 'KAT_POLOZ': '', 'KAT_WODY': '', 'NAJW_WYS': '', 'NAZWA': '', 'OBIEKT': '', 'OPR_UPUST': '', 'OPR_ZBURZ': '', 'POCH_HYDRO': '', 'PRED_PRZEP': '', 'SREDNIA_GL': '', 'STAT_EKSPL': '', 'SZEROKOSC': '', 'TAJNOSC': '', 'TYP_AKWED': '', 'TYP_WYBRZ': '', 'ZN_ORIENT': '', 'POWIERZCHN': '', 'ID': '', 'Shape_Length': '', 'Shape_Area': '', 'rzeka1_pole': '', });
lyr_SIPprojektbug_0.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_SIPprojektrzeka_wybrana_Clip_Clip_1.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'gridcode': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', 'pole_rzeka2': 'no label', });
lyr_SIPprojektbug__2.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', 'rzeka3_pole': 'no label', });
lyr_SIPprojektsiata_heksnowa_3.set('fieldLabels', {'OBJECTID': 'no label', 'GRID_ID': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', 'proc_vmap': 'no label', 'proc_bug': 'no label', 'proc_rzekawybranaclip': 'no label', 'zmiana1': 'no label', 'zmiana2': 'no label', });
lyr_SIPprojektbug_3przebiegin_4.set('fieldLabels', {'OBJECTID': 'no label', 'FID_bug_Vmap': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID': 'no label', 'rzeka1_pole': 'no label', 'FID_bug_': 'no label', 'Id_1': 'no label', 'rzeka3_pole': 'no label', 'FID_rzeka_wybrana_Clip_Clip': 'no label', 'Id_12': 'no label', 'gridcode': 'no label', 'pole_rzeka2': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_SIPprojektbug_Vmap_5.set('fieldLabels', {'OBJECTID': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', 'rzeka1_pole': 'no label', });
lyr_SIPprojektbug_Vmap_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});