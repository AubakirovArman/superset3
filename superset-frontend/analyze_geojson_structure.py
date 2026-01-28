import json
import sys

def analyze_geojson(filepath):
    print(f"Analyzing {filepath}...")
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            data = json.load(f)
            
        print(f"  Type: {data.get('type')}")
        if 'features' not in data:
            print("  ERROR: No 'features' key found.")
            return

        features = data['features']
        print(f"  Feature count: {len(features)}")
        
        if len(features) > 0:
            first_feature = features[0]
            print(f"  First feature type: {first_feature.get('type')}")
            print(f"  First feature properties keys: {list(first_feature.get('properties', {}).keys())}")
            print(f"  First feature geometry type: {first_feature.get('geometry', {}).get('type')}")
            
            # Check for common issues
            for i, feature in enumerate(features):
                props = feature.get('properties', {})
                geom = feature.get('geometry')
                
                if not geom:
                    print(f"  WARNING: Feature {i} has no geometry.")
                    continue
                
                if 'ISO' not in props and 'iso' not in props:
                     print(f"  WARNING: Feature {i} missing ISO property. Keys: {list(props.keys())}")

                # Check for NaNs or Infinity in coordinates (basic check)
                coords_str = str(geom.get('coordinates'))
                if 'NaN' in coords_str or 'Infinity' in coords_str:
                    print(f"  ERROR: Feature {i} contains invalid coordinates (NaN/Infinity).")

                # Validate id field if Superset needs it
                # Superset map plugin often relies on a property mapping to the ISO code
                
    except json.JSONDecodeError as e:
        print(f"  ERROR: Invalid JSON. {e}")
    except Exception as e:
        print(f"  ERROR: {e}")
    print("-" * 30)

base_path = r"plugins\legacy-plugin-chart-country-map\src\countries"
analyze_geojson(f"{base_path}\\kaz_regions.geojson")
analyze_geojson(f"{base_path}\\kaz_raions.geojson")
