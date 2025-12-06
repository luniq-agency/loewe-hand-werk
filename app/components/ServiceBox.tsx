
interface ServiceProps {
    image: string;
    title: string;
    body: string;
    alt: string;
}

export default function ServiceBox (props: ServiceProps) {
return (
    <div className="service-box">
<img src={props.image} width="100%" className="service-box-image" alt={props.alt}/>
<div className="service-box-content">
<h3 style={{textAlign:"left"}}>{props.title}</h3>
<p>{props.body}</p>
</div></div>
) }