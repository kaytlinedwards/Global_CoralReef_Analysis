// Global Variables
var distance = 800 // metres we are allowed to snorkel from the station

// 5.3 Research station location 
Map.setOptions('SATELLITE')
//Map.setCenter(151.91400746,-23.44100605, 17) // zoom

// Take the 10 research station features and make a Feature Collection
var field_stations = ee.FeatureCollection([Heron,Hamilton,Lizard,Daydream, Orpheus, Smithsonian, OneTree, MoretonBay, CoralBay, Kimberly])
print ("Feild Stations:",field_stations)

// Import the Allen Coral Atlat Data
var AllenCoralAtlas = ee.Image("ACA/reef_habitat/v2_0")
print ('Allen Coral Atlas:',AllenCoralAtlas)
//Map.addLayer(AllenCoralAtlas, {}, 'Allen Coral Atlas')

// 5.5 The Analysis - Selecting Coral Only
var benthic = AllenCoralAtlas.select('benthic')
print('Benthic Band:',benthic)
//Map.addLayer(benthic,{},'benthic habitat')

// Create a binary image of coral/algae habitat
// 1 = Coral/Algae, 0 = all other benthic habitats
var coral_binary = benthic.eq(15)
print(coral_binary)

// Mask non-coral/algae pixels
var coral_masked = coral_binary.selfMask()
print('Coral/Algea Cover',coral_masked)

// Display coral/algae habitat on the map
Map.addLayer(coral_masked, {palette: ['00FFFF']}, 'Coral/Algae Habitat')

// Make a buffer
// Your code here (hint: buffer will only work on one feature - use //.first() to select only the first feature in your image collection to //try out a buffer:
//var bufferstation1 = ee.Feature(field_stations.first()) // buffers only one feature.
//Map.addLayer (bufferstation1, {}, 'Heron Buffer')

// 5.5.3 Mapping a Function - Buffering All Research Stations

// Define a function to buffer an individual research station
var buffer_station = function(station) {
  return station.buffer(distance);
};

// Apply the buffer function to all research stations
var station_buffers = field_stations.map(buffer_station);

print('Buffered Research Stations:', station_buffers);
Map.addLayer(station_buffers, {}, "Station Buffers")

//What type of result did you generate? What can you see about the output?
//Answer: The .map() operation generated a FeatureCollection containing 10 buffered polygon features, one for each research station. Each polygon represents an 800 m radius surrounding its original station location. The output retains the individual features, allowing each buffer to be analysed separately.

// 5.5.4 Calculate Coral/Algae Area Within Research Station Buffers

// Calculate coral/algae area within each 800 m buffer
var coral_area_within_800mbuffers = coral_masked
  .multiply(ee.Image.pixelArea())
  .reduceRegions({
    reducer: ee.Reducer.sum(),
    collection: station_buffers,
    scale: 5
  });

print('Coral/Algae Area by Research Station (m²):', coral_area_within_800mbuffers);

// 5.6 Export Coral/Algae Area Results

// Export research station coral/algae area results to Google Drive
Export.table.toDrive({
  collection: coral_area_within_800mbuffers,
  description: 'Coral_Algae_Area_Research_Stations',
  folder: 'MB5370_Module05',
  fileNamePrefix: 'Coral_Algae_Area_800m_Buffers',
  fileFormat: 'CSV',
  selectors: ['station', 'sum']
});

// Export Coral/Algae Habitat Raster

// Select the first research station buffer
var export_region = ee.Feature(station_buffers.first()).geometry();

// Clip the coral/algae habitat image to the buffer
var export_image = coral_masked.clip(export_region);

// Display the clipped image
Map.addLayer(
  export_image,
  {palette: ['00FFFF']},
  'Coral/Algae Habitat - Export Region'
);

// Export the clipped image to Google Drive
Export.image.toDrive({
  image: export_image,
  description: 'Coral_Algae_Habitat_GeoTIFF',
  folder: 'MB5370_Module05',
  fileNamePrefix: 'Coral_Algae_Habitat_800m',
  region: export_region,
  fileFormat: 'GeoTIFF',
  scale: 5,
  maxPixels: 1e9
});


