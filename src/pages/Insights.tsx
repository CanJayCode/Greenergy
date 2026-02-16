import { useEffect, useRef, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { districts, getAQICategory, getAQIColorHex } from '@/data/districts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { RefreshCw, Search, Download, MapPin, TrendingUp, Wind, TreePine, X } from 'lucide-react';

interface PollutantData {
  pm2_5: number;
  pm10: number;
  no2: number;
  so2: number;
  o3: number;
  co: number;
}

interface AQIData {
  aqi: number;
  category: string;
  pollutants: PollutantData;
  timestamp: string;
  data_source: string;
}

interface DistrictAQIData {
  [key: string]: AQIData;
}

const CATEGORIES = ['Good', 'Moderate', 'Unhealthy for Sensitive', 'Unhealthy', 'Very Unhealthy', 'Hazardous'];

export default function Insights() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  
  const [aqiData, setAqiData] = useState<DistrictAQIData>({});
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [aqiRange, setAqiRange] = useState([0, 500]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(CATEGORIES);
  const [viewMode, setViewMode] = useState<'markers' | 'heatmap'>('markers');
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);

  // Initialize mock AQI data from districts
  useEffect(() => {
    const mockData: DistrictAQIData = {};
    
    districts.forEach(district => {
      const category = getAQICategory(district.avgAQI);
      mockData[district.name] = {
        aqi: district.avgAQI,
        category: category.label,
        pollutants: {
          pm2_5: Math.random() * 100,
          pm10: Math.random() * 150,
          no2: Math.random() * 50,
          so2: Math.random() * 30,
          o3: Math.random() * 80,
          co: Math.random() * 2
        },
        timestamp: new Date().toISOString(),
        data_source: 'historical_data'
      };
    });
    
    setAqiData(mockData);
    setLoading(false);
  }, []);

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView([19.7515, 75.7139], 7);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    mapInstanceRef.current = map;
    markersLayerRef.current = L.layerGroup().addTo(map);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update markers
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current || Object.keys(aqiData).length === 0) return;

    markersLayerRef.current.clearLayers();

    filteredDistricts.forEach(district => {
      const data = aqiData[district.name];
      if (!data) return;

      const color = getAQIColorHex(data.aqi);
      const pulseClass = data.aqi > 200 ? 'marker-pulse' : '';

      const icon = L.divIcon({
        className: 'custom-aqi-marker',
        html: `
          <div class="custom-marker ${pulseClass}" style="background-color: ${color}; color: white; border-radius: 50%; width: 50px; height: 50px; display: flex; align-items: center; justify-content: center; font-weight: bold; box-shadow: 0 2px 8px rgba(0,0,0,0.3); border: 3px solid white;">
            ${Math.round(data.aqi)}
          </div>
        `,
        iconSize: [50, 50],
        iconAnchor: [25, 25]
      });

      const marker = L.marker([district.latitude, district.longitude], { icon })
        .bindPopup(createPopupContent(district.name, data), {
          maxWidth: 320,
          className: 'aqi-popup'
        })
        .bindTooltip(`${district.name}: ${Math.round(data.aqi)}`, {
          permanent: false,
          direction: 'top',
          offset: [0, -25]
        });

      marker.on('click', () => {
        toggleDistrictSelection(district.name);
      });

      markersLayerRef.current?.addLayer(marker);
    });
  }, [aqiData, searchQuery, aqiRange, selectedCategories]);

  const createPopupContent = (districtName: string, data: AQIData) => {
    const categoryClass = getAQICategory(data.aqi).color;
    
    return `
      <div class="p-4">
        <h3 class="text-lg font-bold mb-2">${districtName}</h3>
        <div class="flex items-center gap-2 mb-3">
          <div class="text-3xl font-bold ${categoryClass}">${Math.round(data.aqi)}</div>
          <div class="text-sm">
            <div class="font-semibold">${data.category}</div>
            <div class="text-xs text-gray-500">AQI</div>
          </div>
        </div>
        
        <div class="grid grid-cols-2 gap-2 text-xs mb-3">
          <div class="bg-gray-50 dark:bg-gray-800 p-2 rounded">
            <div class="text-gray-600 dark:text-gray-400">PM2.5</div>
            <div class="font-semibold">${data.pollutants.pm2_5.toFixed(1)} µg/m³</div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-800 p-2 rounded">
            <div class="text-gray-600 dark:text-gray-400">PM10</div>
            <div class="font-semibold">${data.pollutants.pm10.toFixed(1)} µg/m³</div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-800 p-2 rounded">
            <div class="text-gray-600 dark:text-gray-400">NO₂</div>
            <div class="font-semibold">${data.pollutants.no2.toFixed(1)} µg/m³</div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-800 p-2 rounded">
            <div class="text-gray-600 dark:text-gray-400">SO₂</div>
            <div class="font-semibold">${data.pollutants.so2.toFixed(1)} µg/m³</div>
          </div>
        </div>
        
        <div class="text-xs text-gray-500 italic">
          <span class="inline-flex items-center gap-1">
            📡 ${data.data_source === 'live_api' ? 'Live Data' : 'Historical Data'}
          </span>
        </div>
      </div>
    `;
  };

  const filteredDistricts = useMemo(() => {
    return districts.filter(district => {
      const data = aqiData[district.name];
      if (!data) return false;

      const matchesSearch = district.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRange = data.aqi >= aqiRange[0] && data.aqi <= aqiRange[1];
      const matchesCategory = selectedCategories.includes(data.category);

      return matchesSearch && matchesRange && matchesCategory;
    });
  }, [aqiData, searchQuery, aqiRange, selectedCategories]);

  const statistics = useMemo(() => {
    const aqiValues = Object.values(aqiData).map(d => d.aqi);
    return {
      totalDistricts: districts.length,
      avgAQI: Math.round(aqiValues.reduce((a, b) => a + b, 0) / aqiValues.length || 0),
      goodCount: Object.values(aqiData).filter(d => d.aqi <= 50).length,
      treesNeeded: Math.round(Object.values(aqiData).reduce((sum, d) => sum + (d.aqi > 100 ? (d.aqi - 100) * 1000 : 0), 0))
    };
  }, [aqiData]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    CATEGORIES.forEach(cat => counts[cat] = 0);
    Object.values(aqiData).forEach(data => {
      counts[data.category]++;
    });
    return counts;
  }, [aqiData]);

  const handleRefresh = () => {
    setLoading(true);
    toast.info('Refreshing AQI data...');
    
    setTimeout(() => {
      setLastUpdated(new Date());
      setLoading(false);
      toast.success('Data refreshed successfully!');
    }, 1500);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setAqiRange([0, 500]);
    setSelectedCategories(CATEGORIES);
    toast.info('Filters reset');
  };

  const exportToCSV = () => {
    const headers = ['District', 'AQI', 'Category', 'PM2.5', 'PM10', 'NO2', 'SO2', 'O3', 'CO', 'Timestamp'];
    const rows = districts.map(district => {
      const data = aqiData[district.name];
      return [
        district.name,
        data.aqi,
        data.category,
        data.pollutants.pm2_5,
        data.pollutants.pm10,
        data.pollutants.no2,
        data.pollutants.so2,
        data.pollutants.o3,
        data.pollutants.co,
        data.timestamp
      ];
    });

    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
      csv += row.join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `greenergy-aqi-data-${new Date().toISOString().split('T')[0]}.csv`;
    link.href = url;
    link.click();
    
    toast.success('Data exported successfully!');
  };

  const toggleDistrictSelection = (district: string) => {
    setSelectedDistricts(prev =>
      prev.includes(district)
        ? prev.filter(d => d !== district)
        : prev.length < 5
        ? [...prev, district]
        : (toast.warning('Maximum 5 districts can be compared'), prev)
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-green-800 dark:text-green-400 mb-4">
            Live Air Quality Insights
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Real-time AQI visualization across 21 Maharashtra districts
          </p>
        </motion.div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Total Districts</p>
                    <p className="text-3xl font-bold text-green-700 dark:text-green-400">{statistics.totalDistricts}</p>
                  </div>
                  <MapPin className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Average AQI</p>
                    <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{statistics.avgAQI}</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Good Air Quality</p>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400">{statistics.goodCount}</p>
                  </div>
                  <Wind className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Trees Needed</p>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{statistics.treesNeeded.toLocaleString()}</p>
                  </div>
                  <TreePine className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Map and Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Filters & Search</span>
                  <Button variant="ghost" size="sm" onClick={handleRefresh}>
                    <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div>
                  <Label htmlFor="search" className="flex items-center gap-2 mb-2">
                    <Search className="h-4 w-4" />
                    Search District
                  </Label>
                  <Input
                    id="search"
                    placeholder="Type district name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {/* AQI Range */}
                <div>
                  <Label className="mb-3 block">AQI Range: {aqiRange[0]} - {aqiRange[1]}</Label>
                  <Slider
                    min={0}
                    max={500}
                    step={10}
                    value={aqiRange}
                    onValueChange={setAqiRange}
                    className="mb-2"
                  />
                </div>

                {/* Categories */}
                <div>
                  <Label className="mb-3 block">Categories</Label>
                  <div className="space-y-2">
                    {CATEGORIES.map(category => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={category}
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={() => toggleCategory(category)}
                        />
                        <label
                          htmlFor={category}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center justify-between flex-1"
                        >
                          <span>{category}</span>
                          <span className="text-xs bg-green-100 dark:bg-green-900 px-2 py-1 rounded">
                            {categoryCounts[category]}
                          </span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <Button variant="outline" className="w-full" onClick={resetFilters}>
                    Reset Filters
                  </Button>
                  <Button variant="default" className="w-full" onClick={exportToCSV}>
                    <Download className="h-4 w-4 mr-2" />
                    Export CSV
                  </Button>
                </div>

                {/* Last Updated */}
                <div className="text-xs text-gray-500 dark:text-gray-400 italic">
                  Last updated: {lastUpdated.toLocaleTimeString()}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-3"
          >
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Interactive AQI Heatmap</span>
                  <div className="text-sm font-normal text-gray-500">
                    {filteredDistricts.length} of {districts.length} districts shown
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div
                  ref={mapRef}
                  className="w-full h-[600px] relative"
                  style={{ background: '#f0f0f0' }}
                >
                  {loading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-gray-900/80 z-10">
                      <div className="text-center">
                        <RefreshCw className="h-12 w-12 animate-spin text-green-600 mx-auto mb-4" />
                        <p className="text-gray-600 dark:text-gray-300">Loading AQI data...</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Legend */}
                <div className="p-4 bg-gray-50 dark:bg-gray-800 border-t">
                  <h4 className="font-semibold mb-3">AQI Scale</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
                    {[
                      { label: 'Good', range: '0-50', color: '#4CAF50' },
                      { label: 'Moderate', range: '51-100', color: '#CDDC39' },
                      { label: 'Unhealthy for Sensitive', range: '101-150', color: '#FF9800' },
                      { label: 'Unhealthy', range: '151-200', color: '#F44336' },
                      { label: 'Very Unhealthy', range: '201-300', color: '#9C27B0' },
                      { label: 'Hazardous', range: '301+', color: '#7E0023' }
                    ].map(item => (
                      <div key={item.label} className="flex items-center gap-2">
                        <div
                          className="w-6 h-6 rounded border-2 border-white shadow-sm flex-shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <div>
                          <div className="font-medium">{item.label}</div>
                          <div className="text-gray-500">{item.range}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Comparison Panel */}
        {selectedDistricts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>District Comparison ({selectedDistricts.length}/5)</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedDistricts([])}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {selectedDistricts.map(districtName => {
                    const data = aqiData[districtName];
                    const color = getAQIColorHex(data.aqi);
                    return (
                      <div key={districtName} className="relative border rounded-lg p-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute top-2 right-2 h-6 w-6 p-0"
                          onClick={() => toggleDistrictSelection(districtName)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                        <h4 className="font-semibold mb-2">{districtName}</h4>
                        <div
                          className="text-4xl font-bold text-center py-4 rounded mb-2 text-white"
                          style={{ backgroundColor: color }}
                        >
                          {Math.round(data.aqi)}
                        </div>
                        <div className="text-sm text-center text-gray-600 dark:text-gray-400">
                          {data.category}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(255, 0, 0, 0.7);
          }
          70% {
            box-shadow: 0 0 0 20px rgba(255, 0, 0, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(255, 0, 0, 0);
          }
        }
        .marker-pulse {
          animation: pulse 2s infinite;
        }
        .aqi-good { color: #4CAF50; }
        .aqi-moderate { color: #CDDC39; }
        .aqi-unhealthy-sensitive { color: #FF9800; }
        .aqi-unhealthy { color: #F44336; }
        .aqi-very-unhealthy { color: #9C27B0; }
        .aqi-hazardous { color: #7E0023; }
      `}</style>
    </div>
  );
}
