# Maximising Field Research Potential: Identifying Optimal Marine Research Stations

An Earth Engine analysis of coral/algae habitat surrounding global marine research stations using Allen Coral Atlas data.

## Project Overview

This project Uses Google Earth Engine and the Allen Coral Atlas to examine the coral/ algae habitat surrounding ten marine research stations. By comparing the estimated area of coral/algea habitat within a 800 meter radius of each station, the analysis aims to identify optimal locations for coral reef research - supporting planning and site selection.

*This Analysis was conducted as part of MB5370 Module 5: Global Analysis at James Cook University.*

### Hypothetical Research Scenario

A team of field marine biologists must select a research station that maximises coral reef sampling potential while operating on a limited research budget. With funding restricted to travel, accommodation and food, all fieldwork must be conducted by snorkelling directly from shore. Using Google Earth Engine and Allen Coral Atlas data, the team compares coral/algae habitat within an 800 m radius of ten research stations to identify the best location for accessible coral sampling.

## Research Objectives

1.  Identify the extent of coral/algae habitat surrounding ten marine research stations using Allen Coral Atlas data.
2.  Calculate the area of coral/algae habitat within an 800 meter radius of each station.
3.  Compare the habitat areas to determine which stations are located in regions with the highest available coral/algae habitat.
4.  Explore how these findings could inform marine field research planning and site selection for coral reef studies in this hypothetical scenario.

## Methodology

### 1. Research Station Selection

Ten marine research stations were selected based on their relevance to coral reef research. The stations were represented as point features in Google Earth Engine.

### 2. Coral/Algae Habitat Classification

The Allen Coral Atlas benthic habitat layer was selected and converted into a binary image, where pixels classified as coral/algae were assigned to a value of 1 and all other habitat classifications were assigned to a value of 0. This was done to isolate raster pixels classified as coral/algae habitat within the study area. Masked pixels were excluded from subsequent calculations.

### 3. Creating Spatial Buffers

A buffer of 800 meters was created around each research station point feature using the Earth Engine's .map() operation. This buffer represents the area of interest for assessing coral/algae habitat availability.

### 4. Habitat Area Calculation

The masked coral/algae image was multiplied by ee.Image.pixelarea() to calculate the area represented by each classified coral/algae pixel. The reduceRegions() function was then used with ee.Reducer.sum() to calculate the total mapped coral/algae habitat area within each research station buffer, and the results were expressed in square metres.

## Exploratory Findings

The analysis revealed varying amounts of coral/algae habitat surrounding the ten marine research stations. Carrie Bow Cay, located in Belize and supports the Smithsonian Tropical Research Institute, was found to have the largest area of coral/algae habitat within its 800 meter buffer, at \~386,477 square metres. This suggests that Carrie Bow Cay may be an optimal location for coral reef research due to its proximity and extensive, easily snorkle-accessible, coral/algae habitats.
