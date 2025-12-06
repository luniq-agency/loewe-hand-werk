import { Button } from "primereact/button";

interface ButtonProps {
    label: string;
}

export default function ButtonBorder( props: ButtonProps ) {
    return (
        <div className="button-wrapper">
            <Button label={props.label} className="rainbow-btn"/>
        </div>
    )
}