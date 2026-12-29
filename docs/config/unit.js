// Everything that differs between units lives here. The rest of docs/ is shared code.
// Register transcribed from "Heat & Humidity Sensor list" (sheet "Unit 3"); spelling tidied.
// [no. at unit, device ID, building, floor, location label, process, extras]
const rows = [
  ['1', 'A003F4', 'Central Area', 'Ground', 'Outdoor wall in the compound', 'Outdoor', { outdoor: true }],
  ['2', '700638', 'Building B', 'Ground', 'Washing range', 'Washing'],
  ['3', 'A003D4', 'Building B', 'Ground', 'Machine folding', 'Folding'],
  ['4', 'A003AC', 'Building B', 'Ground', 'Between stenters, end', 'Stenter', { note: 'WiFi point' }],
  ['5', '575494', 'Building B', 'Ground', 'Jigger', 'Jigger'],
  ['6', '575478', 'Building B', 'Ground', 'Jet dyeing', 'Jet dyeing'],
  ['7', '5754C0', 'Central Area', 'Ground', 'Boiler area seating', 'Boiler'],
  ['8', '575484', 'Building B', 'Ground', 'Near stenter 2 start', 'Stenter'],
  ['9', 'A003CC', 'Building B', 'Ground', 'Folding area', 'Folding'],
  ['19', '57547C', 'Building A', 'Ground', 'Near stenter start, outside loop', 'Stenter', { note: 'WiFi point' }],
  ['10', '70064C', 'Building B', 'First', 'Printing area centre, printing 4', 'Printing', { note: 'WiFi point' }],
  ['11', '700628', 'Building B', 'First', 'Colour kitchen and rotary end', 'Colour kitchen'],
  ['12', '700648', 'Building B', 'First', 'Loop area between buildings', 'Loop'],
  ['13', '700654', 'Building B', 'First', 'Rotary 1', 'Rotary printing'],
  ['14', '700634', 'Building B', 'First', 'Rotary 2', 'Rotary printing'],
  ['14a', null, 'Building A', 'Second', 'Sample table, printing', 'Printing', { note: 'WiFi point. No device ID in the sensor list' }],
  ['15', '57549C', 'Building A', 'Second', 'Charkha', 'Charkha'],
  ['16', '5761A0', 'Building A', 'Second', 'Outside digital printing, combination printing', 'Printing'],
  ['17', '576174', 'Building A', 'Second', 'Greige area near compressor', 'Greige'],
  ['20', null, 'Building A', 'First', 'Printing area, finishing', 'Printing', { note: 'AQI device. No device ID in the sensor list' }],
];

export default {
  unit: 'Unit 3',
  slug: 'unit3',
  city: 'Surat',
  sensors: rows.map(([no, id, building, floor, label, process, x = {}]) => ({ no, id, building, floor, label, process, ...x })),

  // ---- Settings the guide lists under "To check". All are proposals until approved. ----
  bandsApproved: false,
  bandEdges: [35, 45, 55],      // EHI °C. Band 1 < 35 ≤ Band 2 < 45 ≤ Band 3 < 55 ≤ Band 4
  threshold: 45,                // default EHI threshold for exceedance figures, °C
  minCoverage: 0.5,             // below this share of valid intervals a mean is not shown
  tempRange: [0, 70],           // °C; readings outside are flagged. Replace with the manufacturer's limits
  offlineAfterHours: null,      // e.g. 6. While null, status is "Unknown" unless the feed supplies one
};
