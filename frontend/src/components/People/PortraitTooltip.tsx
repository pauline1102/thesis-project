import type {
    ITooltipParams
} from 'ag-grid-community';
import '../../styles/Desk.css';

/**
 * Component for rendering Employee portraits in a tooltip for a AG-grid table
 * @param props Employee portrait url, i.e. "anders.jpg"
 * @returns 
 */
export function PortraitTooltip(props: ITooltipParams) {
    // some of baseurl can be replaced by global env variable, if/when introduced
    const baseUrl = `${import.meta.env.VITE_API_URL}/portraits/`;
    return (
        <img className="portraitTooltip" src={baseUrl + props.value} alt="Employee portrait" />
    );
}