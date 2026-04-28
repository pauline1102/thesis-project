export type DisplayPlacementProps = {
    deskId: string,
    validFrom?: string,
    validTo?: string

}
export function DisplayPlacement(props: DisplayPlacementProps) {
    const pl = props;
    return (
        <div>
            <h6>Current placement</h6>
            <p>Desk: {pl.deskId}</p>
            <p>Valid from: {pl.validFrom}</p>
            <p><strong>Valid to: {pl.validTo ?? 'No date'}</strong></p>
        </div>
    )
}
