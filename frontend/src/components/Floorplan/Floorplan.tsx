import { Stage, Layer, Image, Rect, Group, Circle, Text } from 'react-konva';
import useImage from 'use-image';
import floorplanblank4f from '../../assets/4f-blank.png';
import floorplanblank3f from '../../assets/3f-blank.png';
import { useEffect, useState } from 'react';
import type { DeskFigure } from "@Shared/DeskFigure";
import type { PlacementInfoFP } from '@Shared/PlacementInfoFP';
import type { PersonShort } from '@Shared/PersonShort';
import type { KonvaEventObject } from 'konva/lib/Node';
import type { Person } from '@Shared/Person';
import { EmployeeInfoCard } from '../Desk/EmployeeInfoCard';

const BACKGROUND_X = 1400;
const BACKGROUND_Y = 1312;
const SCALE = 0.6;
const SCALE_STAGE = 0.9;
const STAGE_Y = BACKGROUND_Y * SCALE_STAGE;
const STAGE_X = 1400;
const HEIGHT_PARKINGLOT = BACKGROUND_Y - 40;
const PARKINGLOT_X = BACKGROUND_X + 30;
const PARKINGLOT_Y = 30;





type floorplanProps = {
    floor: string;
    version: number;
}
type Coordinates = {
    x: number;
    y: number;
}

type PersonUI = {
    id: string;          // stable unique id (NOT substring)
    displayName: string; // what you show in the UI
    x: number;
    y: number;
    deskId?: string | undefined;     // undefined = not placed
    rotation: number;
};

type componentProps = {
    x: number;
    y: number;
    id: string;
    rotation: number;
    textColor?: string;
    inUse?: boolean;
    onDragEnd?: (pos: Coordinates) => void;
    onDragStart?: (id: string) => void;
    scale: number;
    onClick?: (e: KonvaEventObject<MouseEvent>) => void;
}



// add textcolor to params and insert in fill={'white'} instead of 'white' to use 
// department colors
function Desk({ x, y, id, rotation, inUse: isActive, scale }: componentProps) {
    return (
        <Group
            scale={{ x: scale, y: scale }}
            rotation={rotation}
            x={x}
            y={y}
        >
            <Circle
                x={0}
                y={17}
                radius={12}
                fill={"#6E260E"}
            />
            <Rect
                x={-40}
                y={-17}
                width={80}
                height={34}
                fill={isActive ? '#C19A6B' : '#C0504D'}
            />
            <Text
                text={id}
                y={-15}
                offsetX={25}
                align='center'
                fontSize={18}
                fontFamily='sans-serif'
                fontStyle='bold'
                fill={'white'}
            />
        </Group>
    );
};

function Person({ x, y, id, rotation, onDragEnd, onDragStart, scale, onClick }: componentProps) {
    return (
        <Group
            scale={{ x: scale, y: scale }}
            x={x}
            y={y}
            draggable={true}
            rotation={rotation}
            onDragStart={(e) => {
                e.target.moveToTop();
                onDragStart?.(id);
            }}
            onDragEnd={(e: KonvaEventObject<DragEvent>) => {
                const newPos = {
                    x: e.target.x(),
                    y: e.target.y()
                };
                onDragEnd?.(newPos);
            }}
            onClick={(e) => {
                onClick!(e);
            }}

        >
            <Rect
                x={0}
                y={0}
                offsetY={-5}
                offsetX={25}
                width={50}
                height={30}
                cornerRadius={10}
                fill={"#5a86ad"}
                stroke={"#5a86ad"}
            //shadowBlur={1}

            />
            <Text
                text={id}
                align='center'
                fontSize={18}
                x={0}
                y={0}
                offsetY={-11}
                offsetX={21}
                fontFamily='sans-serif'
                fontStyle='bold'
                fill={"white"}
            />
        </Group>
    );
};

export function Floorplan({ floor, version }: floorplanProps) {
    const [deskData, setDeskData] = useState<DeskFigure[]>([]);
    const [placementPeople, setPlacementPeople] = useState<PlacementInfoFP[]>([]);
    const [noPlacementPeople, setNoPlacementPeople] = useState<PersonShort[]>([]);
    const [people, setPeople] = useState<PersonUI[]>([]);
    const [draggingId, setDraggingId] = useState<string | null>(null);
    const [showPersonInfo, setShowPersonInfo] = useState<boolean>(false);
    const [selectedPerson, setSelectedPerson] = useState<string>('');

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/placements/floorplan?floor=${floor}`).then(r => r.json()).then(setPlacementPeople);
    }, [floor, version]);

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/desks/deskfigures?floor=${floor}`).then(r => r.json()).then(setDeskData);
    }, [floor]);

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/persons/peopleWoPlac/`).then(r => r.json()).then(setNoPlacementPeople);
    }, [floor, version]);

    useEffect(() => {
        const placed: PersonUI[] = placementPeople.map((p) => {
            const id = p.person;
            return {
                id: id,
                displayName: id.substring(0, 4),
                x: p.x,
                y: p.y,
                deskId: p.deskid,
                rotation: p.rotation
            };
        }
        );

        const unplaced: PersonUI[] = noPlacementPeople.map((person, index) => {
            const id = person.person;
            return {
                id: id,
                displayName: id.substring(0, 4),
                x: PARKINGLOT_X,
                y: index * 35 + 40,
                deskId: undefined,
                rotation: 0
            };
        });
        setPeople([...placed, ...unplaced]);
    }, [placementPeople, noPlacementPeople, floor, version]);

    function Background() {
        const imageurl = floor === '4' ? floorplanblank4f : floorplanblank3f
        const [image] = useImage(imageurl);

        return image ? <Image image={image} width={BACKGROUND_X} height={BACKGROUND_Y} /> : null;
    }

    function getNearbyDesk(pos: Coordinates, currentPersonId: string) {
        const SNAP_DISTANCE = 40;
        const { x, y } = pos;
        return deskData.find(d => {
            const dx = x - d.x;
            const dy = y - d.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            const isNear = distance < SNAP_DISTANCE;

            const isTaken = people.some(p =>
                p.deskId === d.id && p.id !== currentPersonId
            )
            return isNear && !isTaken;
        })
    };

    function handlePersonDragEnd(id: string, newPos: Coordinates) {
        const desk = getNearbyDesk(newPos, id);
        console.log(people);
        console.log(people.filter(q => (q.x >= PARKINGLOT_X && q.y >= PARKINGLOT_Y)).length)
        setPeople(prev =>
            prev.map(p => {
                if (p.id !== id) return p;
                if (desk) {
                    return {
                        ...p,
                        x: desk.x,
                        y: desk.y,
                        deskId: desk.id,
                        rotation: desk.rotation,
                    };
                }

                if (newPos.x > (PARKINGLOT_X - 50) && (newPos.y > PARKINGLOT_Y || newPos.y < PARKINGLOT_Y)) {
                    const new_y = (people.filter(q => (q.x >= PARKINGLOT_X && q.y >= PARKINGLOT_Y)).length) * 45
                    return {
                        ...p,
                        x: new_y >= HEIGHT_PARKINGLOT ? PARKINGLOT_X + 60 : PARKINGLOT_X,
                        y: new_y >= HEIGHT_PARKINGLOT ? PARKINGLOT_Y : new_y,
                        deskId: undefined,
                        rotation: 0,
                    };

                }

                return {
                    ...p,
                    x: newPos.x,
                    y: newPos.y,
                    deskId: undefined,
                    rotation: 0,
                };
            })
        );
    }

    function hidePersonInfo() {
        setSelectedPerson('');
        setShowPersonInfo(false);
    }

    function showPersonInfoHandler(e: KonvaEventObject<MouseEvent>) {
        var id = e.target.attrs.text;
        const person = people.find(e => e.id.startsWith(id));
        id = (person !== undefined) ? person.id : '';
        setSelectedPerson(id);
        setShowPersonInfo(true);
    }


    return (
        <div>


            <Stage width={STAGE_X} height={STAGE_Y} scale={{ x: SCALE_STAGE, y: SCALE_STAGE }}>
                <Layer>
                    <Background />
                </Layer>
                <Layer>
                    <Group>
                        <Rect x={BACKGROUND_X} y={8} width={113} height={HEIGHT_PARKINGLOT} fill="rgba(234, 244, 239, 0.64)" stroke="rgba(173, 219, 197, 0.7)" cornerRadius={8} />
                        <Text x={BACKGROUND_X} y={10}
                            text='Unplaced'
                            fontFamily={'sans-serif'}
                            fill={"black"}
                            fontSize={22}
                            letterSpacing={1.8}
                            padding={3}
                        />
                    </Group>
                    {Object.entries(deskData).map(([index, desk]) => (
                        <Desk
                            key={index}
                            x={desk.x}
                            y={desk.y}
                            id={desk.id}
                            rotation={desk.rotation}
                            textColor={desk.color}
                            inUse={!placementPeople.some(p => p.deskid === desk.id)}
                            scale={SCALE} />
                    ))}
                    {Object.entries(people).map(([, p]) => {
                        const isDragging = draggingId === p.id;
                        const isInParking = !p.deskId;

                        const scale = isDragging ? 0.95 : isInParking ? 0.90 : SCALE;

                        return <Person
                            key={p.id}
                            x={p.x}
                            y={p.y}
                            id={p.displayName}
                            rotation={p.rotation}
                            scale={scale}
                            onDragStart={(id) => setDraggingId(id)}
                            onDragEnd={(pos) => {
                                setDraggingId(null);
                                handlePersonDragEnd(p.id, pos);
                            }}
                            onClick={showPersonInfoHandler}
                        />
                    })
                    }
                </Layer>
            </Stage>
            <EmployeeInfoCard id={selectedPerson} onHide={hidePersonInfo} show={showPersonInfo} size={'sm'} />
        </div>
    )
}