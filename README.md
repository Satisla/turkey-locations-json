# @satisla/turkey-locations

Zero-dependency, offline-first Turkish administrative locations dataset (**81 provinces, 973 districts, 31,947 neighborhoods**) in a single **419 KB** JSON file with TypeScript helpers.

Built and maintained in production by **[Satisla](https://satisla.com)** so e-commerce checkout pages never stall or fail when external location APIs go down.

## Why?

- **0 external API calls** — checkout address dropdowns load in `< 1 ms`
- **419 KB compact JSON** — gzipped `~95 KB`
- **Complete coverage** — 81 il, 973 ilçe, 31.947 mahalle
- **Turkish-aware lookup** — supports both plate/ID and Turkish case-insensitive names (`İstanbul`, `istanbul`, `İSTANBUL`)

## Installation

```bash
npm install @satisla/turkey-locations
```

## Usage

```ts
import {
  getProvinces,
  getDistricts,
  getNeighborhoods,
  getNeighborhoodsByNames,
} from "@satisla/turkey-locations";

// 1. List all 81 provinces
const provinces = getProvinces();
// [{ id: 1, name: "Adana" }, ..., { id: 34, name: "İstanbul" }, ...]

// 2. Get districts by plate code or name
const istanbulDistricts = getDistricts(34);
const ankaraDistricts = getDistricts("Ankara");

// 3. Get neighborhoods by district ID or names
const kadikoyNeighborhoods = getNeighborhoodsByNames("İstanbul", "Kadıköy");
```

### Next.js App Router API Route Example

```ts
// app/api/locations/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getProvinces, getDistricts, getNeighborhoodsByNames } from "@satisla/turkey-locations";

export function GET(req: NextRequest) {
  const province = req.nextUrl.searchParams.get("province");
  const district = req.nextUrl.searchParams.get("district");

  if (province && district) {
    return NextResponse.json({ neighborhoods: getNeighborhoodsByNames(province, district) });
  }
  if (province) {
    return NextResponse.json({ districts: getDistricts(province) });
  }
  return NextResponse.json({ provinces: getProvinces() });
}
```

## License

MIT © [Satisla](https://satisla.com)
