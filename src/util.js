
import React from "react";
import numeral from "numeral";
import { CircleMarker, Popup } from "react-leaflet";

const caseTypeColors = {
    cases: "#CC1034",
    recovered: "#00A651",
    deaths: "#fb4443"
};

const MIN_RADIUS = 3;
const MAX_RADIUS = 26;

// Draw proportional circle markers on the map
export const showDataOnMap = (data, casesType = "cases") => {
    const metric = caseTypeColors[casesType] 
        ? casesType 
        : "cases";

    const color = caseTypeColors[metric];

    // Filter invalid country coordinates and statistics
    const validCountries = data.filter(country =>
        country.countryInfo &&
        Number.isFinite(country.countryInfo.lat) &&
        Number.isFinite(country.countryInfo.long) &&
        Number.isFinite(country[metric]) &&
        country[metric] > 0
    );

    // Find the maximum value for the selected metric
    const maxCases = validCountries.reduce(
        (max, country) => Math.max(max, country[metric]),
        0
    );

    return validCountries.map(country => {
        // Normalize circle radius in pixels
        const radius = Math.max(
            MIN_RADIUS,
            MAX_RADIUS * Math.sqrt(country[metric] / maxCases)
        );

        return (
            <CircleMarker
                key={country.countryInfo.iso3 || country.country}
                center={[
                    country.countryInfo.lat,
                    country.countryInfo.long
                ]}
                radius={radius}
                color={color}
                fillColor={color}
                fillOpacity={0.35}
                weight={1}
            >
                <Popup>
                    <div className="info-container">
                        <div
                            className="info-flag"
                            style={{
                                backgroundImage: `url(${country.countryInfo.flag})`
                            }}
                        />
                        <div className="info-name">
                            {country.country}
                        </div>
                        <div className="info-cases">
                            Cases: {numeral(country.cases).format("0,0")}
                        </div>
                        <div className="info-recovered">
                            Recovered: {numeral(country.recovered).format("0,0")}
                        </div>
                        <div className="info-deaths">
                            Deaths: {numeral(country.deaths).format("0,0")}
                        </div>
                    </div>
                </Popup>
            </CircleMarker>
        );
    });
};
