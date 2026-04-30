import { formatFullDate } from "@Shared/functions/formatDate";

type DisplayPlacementProps = {
    deskId: string,
    validFrom?: string,
    validTo?: string

}
export function DisplayPlacement(props: DisplayPlacementProps) {
    const pl = props;
    return (
        <div id="displayPlacementContainer">
            <h6>Current placement:</h6>
            <p>Desk: {pl.deskId}</p>
            <p>Valid from: {formatFullDate(new Date(pl.validFrom!))}</p>
            <p id="lastLine"><strong>Valid to: {pl.validTo ? formatFullDate(new Date(pl.validTo!)) : 'Indefinite'}</strong></p>
        </div>
    )
}
