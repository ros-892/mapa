var wms_layers = [];


        var lyr_GoogleLabels_0 = new ol.layer.Tile({
            'title': 'Google Labels',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=h&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_secciones_hillo_2 = new ol.format.GeoJSON();
var features_secciones_hillo_2 = format_secciones_hillo_2.readFeatures(json_secciones_hillo_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_secciones_hillo_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_secciones_hillo_2.addFeatures(features_secciones_hillo_2);
var lyr_secciones_hillo_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_secciones_hillo_2, 
                style: style_secciones_hillo_2,
                popuplayertitle: 'secciones_hillo',
                interactive: true,
                title: '<img src="styles/legend/secciones_hillo_2.png" /> secciones_hillo'
            });
var format_Legustariaquevuelvaaserpresidente_3 = new ol.format.GeoJSON();
var features_Legustariaquevuelvaaserpresidente_3 = format_Legustariaquevuelvaaserpresidente_3.readFeatures(json_Legustariaquevuelvaaserpresidente_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Legustariaquevuelvaaserpresidente_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Legustariaquevuelvaaserpresidente_3.addFeatures(features_Legustariaquevuelvaaserpresidente_3);
var lyr_Legustariaquevuelvaaserpresidente_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Legustariaquevuelvaaserpresidente_3, 
                style: style_Legustariaquevuelvaaserpresidente_3,
                popuplayertitle: 'Le gustaria que vuelva a ser presidente',
                interactive: true,
    title: 'Le gustaria que vuelva a ser presidente<br />\
    <img src="styles/legend/Legustariaquevuelvaaserpresidente_3_0.png" /> No<br />\
    <img src="styles/legend/Legustariaquevuelvaaserpresidente_3_1.png" /> Si<br />' });
var format_Comoconsiderasutrabajo_4 = new ol.format.GeoJSON();
var features_Comoconsiderasutrabajo_4 = format_Comoconsiderasutrabajo_4.readFeatures(json_Comoconsiderasutrabajo_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Comoconsiderasutrabajo_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Comoconsiderasutrabajo_4.addFeatures(features_Comoconsiderasutrabajo_4);
var lyr_Comoconsiderasutrabajo_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Comoconsiderasutrabajo_4, 
                style: style_Comoconsiderasutrabajo_4,
                popuplayertitle: 'Como considera su trabajo',
                interactive: true,
                title: '<img src="styles/legend/Comoconsiderasutrabajo_4.png" /> Como considera su trabajo'
            });
var format_ConoceaALC_5 = new ol.format.GeoJSON();
var features_ConoceaALC_5 = format_ConoceaALC_5.readFeatures(json_ConoceaALC_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ConoceaALC_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ConoceaALC_5.addFeatures(features_ConoceaALC_5);
var lyr_ConoceaALC_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ConoceaALC_5, 
                style: style_ConoceaALC_5,
                popuplayertitle: 'Conoce a ALC',
                interactive: true,
    title: 'Conoce a ALC<br />\
    <img src="styles/legend/ConoceaALC_5_0.png" /> No<br />\
    <img src="styles/legend/ConoceaALC_5_1.png" /> Si<br />' });

lyr_GoogleLabels_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_secciones_hillo_2.setVisible(true);lyr_Legustariaquevuelvaaserpresidente_3.setVisible(true);lyr_Comoconsiderasutrabajo_4.setVisible(true);lyr_ConoceaALC_5.setVisible(true);
var layersList = [lyr_GoogleLabels_0,lyr_GoogleHybrid_1,lyr_secciones_hillo_2,lyr_Legustariaquevuelvaaserpresidente_3,lyr_Comoconsiderasutrabajo_4,lyr_ConoceaALC_5];
lyr_secciones_hillo_2.set('fieldAliases', {'ID': 'ID', 'ENTIDAD': 'ENTIDAD', 'MUNICIPIO': 'MUNICIPIO', 'SECCION': 'SECCION', 'TIPO': 'TIPO', 'CONTROL': 'CONTROL', });
lyr_Legustariaquevuelvaaserpresidente_3.set('fieldAliases', {'Marca temp': 'Marca temp', 'Ingresa tu': 'Ingresa tu', '1. De los': '1. De los', '2. Cuenta': '2. Cuenta', '2.1 Mencio': '2.1 Mencio', 'Causa por': 'Causa por', '2.3 �Le': '2.3 �Le', 'Nombre com': 'Nombre com', 'Tel�fono': 'Tel�fono', '3. �Cono': '3. �Cono', '3.1 Que ti': '3.1 Que ti', 'Nombre del': 'Nombre del', 'Tel�fo_1': 'Tel�fo_1', '4. �Cono': '4. �Cono', '4.1 Activi': '4.1 Activi', '5. �Uste': '5. �Uste', '�C�mo': '�C�mo', '�Qu� e': '�Qu� e', '6. �Le g': '6. �Le g', '�C�m_1': '�C�m_1', '�Acepta': '�Acepta', 'Nombre': 'Nombre', 'Tel�fo_2': 'Tel�fo_2', '7. Su cred': '7. Su cred', 'Razon porq': 'Razon porq', '7.2 Le gus': '7.2 Le gus', 'Nombre d_1': 'Nombre d_1', 'Telefono': 'Telefono', '7. Si hoy': '7. Si hoy', '6.1 �Le': '6.1 �Le', 'Puntuaci��': 'Puntuaci��', 'Si respond': 'Si respond', 'Direcci�': 'Direcci�', 'Nombre c_1': 'Nombre c_1', 'Tel�fo_3': 'Tel�fo_3', 'Localizaci': 'Localizaci', 'Localiza_1': 'Localiza_1', });
lyr_Comoconsiderasutrabajo_4.set('fieldAliases', {'Marca temp': 'Marca temp', 'Ingresa tu': 'Ingresa tu', '1. De los': '1. De los', '2. Cuenta': '2. Cuenta', '2.1 Mencio': '2.1 Mencio', 'Causa por': 'Causa por', '2.3 �Le': '2.3 �Le', 'Nombre com': 'Nombre com', 'Tel�fono': 'Tel�fono', '3. �Cono': '3. �Cono', '3.1 Que ti': '3.1 Que ti', 'Nombre del': 'Nombre del', 'Tel�fo_1': 'Tel�fo_1', '4. �Cono': '4. �Cono', '4.1 Activi': '4.1 Activi', '5. �Uste': '5. �Uste', '�C�mo': '�C�mo', '�Qu� e': '�Qu� e', '6. �Le g': '6. �Le g', '�C�m_1': '�C�m_1', '�Acepta': '�Acepta', 'Nombre': 'Nombre', 'Tel�fo_2': 'Tel�fo_2', '7. Su cred': '7. Su cred', 'Razon porq': 'Razon porq', '7.2 Le gus': '7.2 Le gus', 'Nombre d_1': 'Nombre d_1', 'Telefono': 'Telefono', '7. Si hoy': '7. Si hoy', '6.1 �Le': '6.1 �Le', 'Puntuaci��': 'Puntuaci��', 'Si respond': 'Si respond', 'Direcci�': 'Direcci�', 'Nombre c_1': 'Nombre c_1', 'Tel�fo_3': 'Tel�fo_3', 'Localizaci': 'Localizaci', 'Localiza_1': 'Localiza_1', });
lyr_ConoceaALC_5.set('fieldAliases', {'5. Conoce ': '5. Conoce ', });
lyr_secciones_hillo_2.set('fieldImages', {'ID': 'TextEdit', 'ENTIDAD': 'TextEdit', 'MUNICIPIO': 'TextEdit', 'SECCION': 'TextEdit', 'TIPO': 'TextEdit', 'CONTROL': 'TextEdit', });
lyr_Legustariaquevuelvaaserpresidente_3.set('fieldImages', {'Marca temp': 'TextEdit', 'Ingresa tu': 'TextEdit', '1. De los': 'TextEdit', '2. Cuenta': 'TextEdit', '2.1 Mencio': 'TextEdit', 'Causa por': 'TextEdit', '2.3 �Le': 'TextEdit', 'Nombre com': 'TextEdit', 'Tel�fono': 'TextEdit', '3. �Cono': 'TextEdit', '3.1 Que ti': 'TextEdit', 'Nombre del': 'TextEdit', 'Tel�fo_1': 'TextEdit', '4. �Cono': 'TextEdit', '4.1 Activi': 'TextEdit', '5. �Uste': 'TextEdit', '�C�mo': 'TextEdit', '�Qu� e': 'TextEdit', '6. �Le g': 'TextEdit', '�C�m_1': 'TextEdit', '�Acepta': 'TextEdit', 'Nombre': 'TextEdit', 'Tel�fo_2': 'TextEdit', '7. Su cred': 'TextEdit', 'Razon porq': 'TextEdit', '7.2 Le gus': 'TextEdit', 'Nombre d_1': 'TextEdit', 'Telefono': 'TextEdit', '7. Si hoy': 'TextEdit', '6.1 �Le': 'TextEdit', 'Puntuaci��': 'TextEdit', 'Si respond': 'TextEdit', 'Direcci�': 'TextEdit', 'Nombre c_1': 'TextEdit', 'Tel�fo_3': 'TextEdit', 'Localizaci': 'TextEdit', 'Localiza_1': 'TextEdit', });
lyr_Comoconsiderasutrabajo_4.set('fieldImages', {'Marca temp': 'TextEdit', 'Ingresa tu': 'TextEdit', '1. De los': 'TextEdit', '2. Cuenta': 'TextEdit', '2.1 Mencio': 'TextEdit', 'Causa por': 'TextEdit', '2.3 �Le': 'TextEdit', 'Nombre com': 'TextEdit', 'Tel�fono': 'TextEdit', '3. �Cono': 'TextEdit', '3.1 Que ti': 'TextEdit', 'Nombre del': 'TextEdit', 'Tel�fo_1': 'TextEdit', '4. �Cono': 'TextEdit', '4.1 Activi': 'TextEdit', '5. �Uste': 'TextEdit', '�C�mo': 'TextEdit', '�Qu� e': 'TextEdit', '6. �Le g': 'TextEdit', '�C�m_1': 'TextEdit', '�Acepta': 'TextEdit', 'Nombre': 'TextEdit', 'Tel�fo_2': 'TextEdit', '7. Su cred': 'TextEdit', 'Razon porq': 'TextEdit', '7.2 Le gus': 'TextEdit', 'Nombre d_1': 'TextEdit', 'Telefono': 'TextEdit', '7. Si hoy': 'TextEdit', '6.1 �Le': 'TextEdit', 'Puntuaci��': 'TextEdit', 'Si respond': 'TextEdit', 'Direcci�': 'TextEdit', 'Nombre c_1': 'TextEdit', 'Tel�fo_3': 'TextEdit', 'Localizaci': 'TextEdit', 'Localiza_1': 'TextEdit', });
lyr_ConoceaALC_5.set('fieldImages', {'5. Conoce ': 'TextEdit', });
lyr_secciones_hillo_2.set('fieldLabels', {'ID': 'hidden field', 'ENTIDAD': 'hidden field', 'MUNICIPIO': 'hidden field', 'SECCION': 'inline label - visible with data', 'TIPO': 'hidden field', 'CONTROL': 'hidden field', });
lyr_Legustariaquevuelvaaserpresidente_3.set('fieldLabels', {'Marca temp': 'hidden field', 'Ingresa tu': 'hidden field', '1. De los': 'hidden field', '2. Cuenta': 'hidden field', '2.1 Mencio': 'hidden field', 'Causa por': 'hidden field', '2.3 �Le': 'hidden field', 'Nombre com': 'hidden field', 'Tel�fono': 'hidden field', '3. �Cono': 'hidden field', '3.1 Que ti': 'hidden field', 'Nombre del': 'hidden field', 'Tel�fo_1': 'hidden field', '4. �Cono': 'hidden field', '4.1 Activi': 'hidden field', '5. �Uste': 'hidden field', '�C�mo': 'hidden field', '�Qu� e': 'hidden field', '6. �Le g': 'no label', '�C�m_1': 'hidden field', '�Acepta': 'hidden field', 'Nombre': 'hidden field', 'Tel�fo_2': 'hidden field', '7. Su cred': 'hidden field', 'Razon porq': 'hidden field', '7.2 Le gus': 'hidden field', 'Nombre d_1': 'hidden field', 'Telefono': 'hidden field', '7. Si hoy': 'hidden field', '6.1 �Le': 'hidden field', 'Puntuaci��': 'hidden field', 'Si respond': 'hidden field', 'Direcci�': 'hidden field', 'Nombre c_1': 'hidden field', 'Tel�fo_3': 'hidden field', 'Localizaci': 'hidden field', 'Localiza_1': 'hidden field', });
lyr_Comoconsiderasutrabajo_4.set('fieldLabels', {'Marca temp': 'hidden field', 'Ingresa tu': 'hidden field', '1. De los': 'hidden field', '2. Cuenta': 'hidden field', '2.1 Mencio': 'hidden field', 'Causa por': 'hidden field', '2.3 �Le': 'hidden field', 'Nombre com': 'hidden field', 'Tel�fono': 'hidden field', '3. �Cono': 'hidden field', '3.1 Que ti': 'hidden field', 'Nombre del': 'hidden field', 'Tel�fo_1': 'hidden field', '4. �Cono': 'hidden field', '4.1 Activi': 'hidden field', '5. �Uste': 'hidden field', '�C�mo': 'no label', '�Qu� e': 'hidden field', '6. �Le g': 'hidden field', '�C�m_1': 'hidden field', '�Acepta': 'hidden field', 'Nombre': 'hidden field', 'Tel�fo_2': 'hidden field', '7. Su cred': 'hidden field', 'Razon porq': 'hidden field', '7.2 Le gus': 'hidden field', 'Nombre d_1': 'hidden field', 'Telefono': 'hidden field', '7. Si hoy': 'hidden field', '6.1 �Le': 'hidden field', 'Puntuaci��': 'hidden field', 'Si respond': 'hidden field', 'Direcci�': 'hidden field', 'Nombre c_1': 'hidden field', 'Tel�fo_3': 'hidden field', 'Localizaci': 'hidden field', 'Localiza_1': 'hidden field', });
lyr_ConoceaALC_5.set('fieldLabels', {'5. Conoce ': 'inline label - visible with data', });
lyr_ConoceaALC_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});