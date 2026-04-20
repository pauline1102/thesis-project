//import { useState } from 'react';
import { Stage, Layer, Image, Shape, Rect, Group, Circle, Text } from 'react-konva';
import useImage from 'use-image';
import floorplanblank from '../../assets/4f-blank.png';
import { useEffect, useState } from 'react';
import type { DeskFigure } from "@Shared/DeskFigure";
import type { PlacementInfoFP } from '@Shared/PlacementInfoFP';

function Background() {
    const [image] = useImage(floorplanblank);
   
    return image ? <Image image={image} width={1400} height={1312} /> : null;
}

const desks = {
    "4T001": {
        "x": 127,
        "y": 1246,
        "rotation": 90,
        "deskColor": "black"
    },
    "4T002": {
        "x": 1321,
        "y": 1102,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T003": {
        "x": 151,
        "y": 1246,
        "rotation": 270,
        "deskColor": "magenta"
    },
    "4T004": {
        "x": 1321,
        "y": 1078,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T005": {
        "x": 68,
        "y": 1224,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T006": {
        "x": 1170,
        "y": 1004,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T007": {
        "x": 68,
        "y": 1203,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T008": {
        "x": 1258,
        "y": 997,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T010": {
        "x": 1333,
        "y": 997,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T011": {
        "x": 71,
        "y": 1122,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T012": {
        "x": 1170,
        "y": 980,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T014": {
        "x": 1258,
        "y": 975,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T016": {
        "x": 1333,
        "y": 975,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T018": {
        "x": 1173,
        "y": 908,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T020": {
        "x": 1258,
        "y": 894,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T022": {
        "x": 1319,
        "y": 894,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T024": {
        "x": 1173,
        "y": 884,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T026": {
        "x": 1258,
        "y": 871,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T028": {
        "x": 1319,
        "y": 871,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T030": {
        "x": 1173,
        "y": 805,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T032": {
        "x": 1319,
        "y": 790,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T032a": {
        "x": 1258,
        "y": 790,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T034": {
        "x": 1173,
        "y": 782,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T036": {
        "x": 1319,
        "y": 768,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T036a": {
        "x": 1258,
        "y": 768,
        "rotation": 180,
        "deskColor": "magenta"
    },
    "4T038": {
        "x": 1161,
        "y": 719,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T038a": {
        "x": 1210,
        "y": 719,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T046d": {
        "x": 1161,
        "y": 633,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T046e": {
        "x": 1210,
        "y": 633,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T039": {
        "x": 521,
        "y": 483,
        "rotation": 270,
        "deskColor": "black"
    },
    "4T040": {
        "x": 1161,
        "y": 697,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T040a": {
        "x": 1210,
        "y": 697,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T041": {
        "x": 302,
        "y": 559,
        "rotation": 90,
        "deskColor": "green"
    },
    "4T043": {
        "x": 326,
        "y": 559,
        "rotation": 270,
        "deskColor": "green"
    },
    "4T045": {
        "x": 314,
        "y": 527,
        "rotation": 180,
        "deskColor": "green"
    },
    "4T046": {
        "x": 1161,
        "y": 547,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T046a": {
        "x": 1210,
        "y": 547,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T047": {
        "x": 212,
        "y": 517,
        "rotation": 270,
        "deskColor": "magenta"
    },
    "4T048": {
        "x": 1161,
        "y": 525,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T048a": {
        "x": 1210,
        "y": 525,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T046b": {
        "x": 1161,
        "y": 611,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T046c": {
        "x": 1210,
        "y": 611,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T049": {
        "x": 275,
        "y": 475,
        "rotation": 90,
        "deskColor": "black"
    },
    "4T050": {
        "x": 1282,
        "y": 499,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T051": {
        "x": 300,
        "y": 475,
        "rotation": 270,
        "deskColor": "black"
    },
    "4T052": {
        "x": 1329,
        "y": 499,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T053": {
        "x": 131,
        "y": 559,
        "rotation": 90,
        "deskColor": "green"
    },
    "4T054": {
        "x": 1282,
        "y": 477,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T055": {
        "x": 156,
        "y": 559,
        "rotation": 270,
        "deskColor": "black"
    },
    "4T056": {
        "x": 1329,
        "y": 477,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T057": {
        "x": 65,
        "y": 534,
        "rotation": 0,
        "deskColor": "green"
    },
    "4T058": {
        "x": 1166,
        "y": 456,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T059": {
        "x": 154,
        "y": 497,
        "rotation": 270,
        "deskColor": "green"
    },
    "4T060": {
        "x": 1216,
        "y": 456,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T061": {
        "x": 65,
        "y": 478,
        "rotation": 0,
        "deskColor": "green"
    },
    "4T062": {
        "x": 1166,
        "y": 435,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T063": {
        "x": 65,
        "y": 455,
        "rotation": 180,
        "deskColor": "green"
    },
    "4T064": {
        "x": 1216,
        "y": 435,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T066": {
        "x": 1316,
        "y": 394,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T067": {
        "x": 70,
        "y": 374,
        "rotation": 0,
        "deskColor": "green"
    },
    "4T068": {
        "x": 1316,
        "y": 372,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T069": {
        "x": 109,
        "y": 374,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T070": {
        "x": 1205,
        "y": 310,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T071": {
        "x": 70,
        "y": 350,
        "rotation": 180,
        "deskColor": "green"
    },
    "4T072": {
        "x": 1205,
        "y": 288,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T073": {
        "x": 109,
        "y": 350,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T074": {
        "x": 1331,
        "y": 290,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T075": {
        "x": 211,
        "y": 325,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T076": {
        "x": 1331,
        "y": 268,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T077": {
        "x": 211,
        "y": 303,
        "rotation": 180,
        "deskColor": "green"
    },
    "4T078": {
        "x": 1205,
        "y": 231,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T079": {
        "x": 70,
        "y": 269,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T080": {
        "x": 1292,
        "y": 221,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T081": {
        "x": 109,
        "y": 269,
        "rotation": 0,
        "deskColor": "black"
    },
    "4T082": {
        "x": 1292,
        "y": 197,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T083": {
        "x": 70,
        "y": 248,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T084": {
        "x": 1170,
        "y": 131,
        "rotation": 90,
        "deskColor": "blue"
    },
    "4T085": {
        "x": 109,
        "y": 248,
        "rotation": 180,
        "deskColor": "black"
    },
    "4T086": {
        "x": 1170,
        "y": 66,
        "rotation": 90,
        "deskColor": "blue"
    },
    "4T087": {
        "x": 211,
        "y": 234,
        "rotation": 0,
        "deskColor": "green"
    },
    "4T088": {
        "x": 1195,
        "y": 67,
        "rotation": 270,
        "deskColor": "black"
    },
    "4T089": {
        "x": 68,
        "y": 197,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T090": {
        "x": 1302,
        "y": 96,
        "rotation": 0,
        "deskColor": "blue"
    },
    "4T091": {
        "x": 68,
        "y": 143,
        "rotation": 180,
        "deskColor": "blue"
    },
    "4T092": {
        "x": 1195,
        "y": 131,
        "rotation": 270,
        "deskColor": "blue"
    },
    "4T093": {
        "x": 100,
        "y": 71,
        "rotation": 90,
        "deskColor": "blue"
    },
    "4T095": {
        "x": 124,
        "y": 71,
        "rotation": 270,
        "deskColor": "blue"
    },
    "4T097": {
        "x": 214,
        "y": 71,
        "rotation": 90,
        "deskColor": "black"
    },
    "4T097a": {
        "x": 363,
        "y": 101,
        "rotation": 90,
        "deskColor": "blue"
    },
    "4T099": {
        "x": 238,
        "y": 71,
        "rotation": 270,
        "deskColor": "blue"
    },
    "4T101": {
        "x": 506,
        "y": 84,
        "rotation": 90,
        "deskColor": "blue"
    },
    "4T103": {
        "x": 530,
        "y": 84,
        "rotation": 270,
        "deskColor": "black"
    },
    "4T105": {
        "x": 635,
        "y": 141,
        "rotation": 90,
        "deskColor": "black"
    },
    "4T107": {
        "x": 657,
        "y": 141,
        "rotation": 270,
        "deskColor": "blue"
    },
    "4T109": {
        "x": 635,
        "y": 76,
        "rotation": 90,
        "deskColor": "blue"
    },
    "4T111": {
        "x": 657,
        "y": 76,
        "rotation": 270,
        "deskColor": "blue"
    }
}
type componentProps = {
    x: number;
    y: number;
    id: string;
    rotation: number;
    textColor?: string;
    isActive?: boolean; 
}

function Person ({ x, y, id, rotation}: componentProps){
    return (
        <Group scale={{ x: 0.6, y: 0.6 }} rotation={rotation} x={x} y={y} >
            <Circle
                x={0}
                y={17}
                radius={24}
                offsetY={-10}
                fill={"#fc0ce0"}
            />
            <Text
                text={id}
                align='center'
                fontSize={18}
                fontFamily='sans-serif'
                fontStyle='bold'
                fill={"black"}
                rotation={-rotation}
            />
        </Group>
    );
};
function Desk({ x, y, id, rotation, textColor, isActive }: componentProps) {
    return (
        <Group scale={{ x: 0.6, y: 0.6 }} rotation={rotation} x={x} y={y} >
            <Rect
                x={-40}
                y={-17}
                width={80}
                height={34}
                fill={isActive ? '#a0f4a0' : '#f99f9f'}
            />
            <Circle
                x={0}
                y={17}
                radius={12}
                fill={"#B0B0B0"}
            />
            <Text
                text={id}
                y={-15}
                offsetX={25}
                align='center'
                fontSize={18}
                fontFamily='sans-serif'
                fontStyle='bold'
                fill={textColor}
            />
        </Group>
    );
};

type floorplanProps = {
    floor: string; 
}

export function Floorplan(props: floorplanProps) {
    const [deskData, setDeskData] = useState<DeskFigure[]>();
    const [placementData, setPlacementData] = useState<PlacementInfoFP[]>(); 

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/placements/floorplan?floor=${props.floor}`).then(r => r.json()).then(setPlacementData);
        
    }, []);

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/desks`).then(r => r.json()).then(setDeskData);
    }, []);

    console.log(placementData); 
    console.log(deskData); 



    
 
    return (
        <Stage width={1600} height={1312} style={{ border: '10px solid red' }}>
            <Layer>
                <Background />

            </Layer>
            <Layer>
                {Object.entries(desks).map(([id, desk])=> (
                    <Desk x={desk.x} y={desk.y} id={id} rotation={desk.rotation} textColor={desk.deskColor} isActive={true} />
                ))}
                {/* <Desk x={127} y={1246} deskId={"4T001"} rotation={90} deskColor={"#000000"} isActive={true} />
                <Desk x={792.6} y={661.2} deskId={"4T002"} rotation={0} deskColor={"#000000"} isActive={true} />
                <Desk x={0} y={0} deskId={"4T003"} rotation={0} deskColor={"#000000"} isActive={true} /> */}

                <Person x={127} y={1246} id={"majkj"} rotation={90}/>
            </Layer>

        </Stage>
    )
}