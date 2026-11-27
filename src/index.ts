import dataset from "../data/turkey-locations.json";

export interface TurkeyDistrict {
  id: number;
  name: string;
}

export interface TurkeyProvince {
  id: number;
  name: string;
  districts: TurkeyDistrict[];
}

export interface TurkeyLocationsDataset {
  updatedAt: string;
  provinces: TurkeyProvince[];
  neighborhoodsByDistrictId: Record<string, string[]>;
}

const data = dataset as TurkeyLocationsDataset;

function normTr(s: string): string {
  return s.trim().toLocaleLowerCase("tr-TR");
}

/** Returns all 81 Turkish provinces sorted by plate code / name. */
export function getProvinces(): Array<{ id: number; name: string }> {
  return data.provinces.map(({ id, name }) => ({ id, name }));
}

/** Returns all districts for a given province ID or province name (case-insensitive, Turkish-aware). */
export function getDistricts(provinceIdOrName: number | string): TurkeyDistrict[] {
  const found =
    typeof provinceIdOrName === "number"
      ? data.provinces.find((p) => p.id === provinceIdOrName)
      : data.provinces.find((p) => normTr(p.name) === normTr(provinceIdOrName));
  return found ? found.districts : [];
}

/** Returns all neighborhoods for a given district ID. */
export function getNeighborhoods(districtId: number | string): string[] {
  return data.neighborhoodsByDistrictId[String(districtId)] ?? [];
}

/** Returns neighborhoods by province name + district name (handy for checkout forms). */
export function getNeighborhoodsByNames(provinceName: string, districtName: string): string[] {
  const districts = getDistricts(provinceName);
  const district = districts.find((d) => normTr(d.name) === normTr(districtName));
  return district ? getNeighborhoods(district.id) : [];
}

/** Dataset metadata & counts. */
export function getDatasetStats() {
  const districtCount = data.provinces.reduce((sum, p) => sum + p.districts.length, 0);
  const neighborhoodCount = Object.values(data.neighborhoodsByDistrictId).reduce(
    (sum, list) => sum + list.length,
    0
  );
  return {
    updatedAt: data.updatedAt,
    provinces: data.provinces.length,
    districts: districtCount,
    neighborhoods: neighborhoodCount,
  };
}

export { data as turkeyLocationsData };
