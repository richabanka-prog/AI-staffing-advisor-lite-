import React from "react";
import { Chart } from "react-google-charts";
export const data = [
    ["From", "To", "Number of Jobs"],
    ["Medical and Health Services Managers", "", 31023],
    ["Nursing Assistants", "", 24081],
    ["Postsecondary Teachers", "", 17908],
    ["Licensed Practical and Licensed Vocational Nurses", "", 15806],
    ["Social and Human Service Assistants", "", 13513],
    ["Medical Assistants", "", 11628],
    ["Nurse Practitioners", "", 9892],
    [
        "First-Line Supervisors of Office and Administrative Support Workers ",
        "",
        9209
    ],
    ["Managers, All Other", "", 7185],
    ["Chief Executives", "", 6995],
    ["", "Medical and Health Services Managers ", 48352],
    ["", "Nurse Practitioners ", 36011],
    ["", "Postsecondary Teachers ", 23108],
    ["", "Social and Human Service Assistants ", 11736],
    [
        "",
        "First-Line Supervisors of Office and Administrative Support Workers",
        9251
    ],
    ["", "Chief Executives ", 7418],
    ["", "Managers, All Other ", 7344],
    ["", "Natural Sciences Managers ", 6485],
    ["", "Mental Health and Substance Abuse Social Workers ", 6141],
    ["", "Computer Systems Analysts ", 5800]
];
export const options = {
    sankey: {
        link: { color: { fill: "#438765" } },
        node: {
            colors: [
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058",
                "#202058"
            ],
            label: { color: "black" }
        }
    }
};
export function App() {
    return (
        <div style={{ backgroundColor: "transparent" }}>
            <Chart
                chartType="Sankey"
                width="100%"
                height="95vh"
                data={data}
                options={options}
            />
        </div>
    );
}