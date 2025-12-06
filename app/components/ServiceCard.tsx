
interface ServiceProps {
  title: string;
  image: string;
}

export default function ServiceCard(props: ServiceProps) {
const imagePath = `url(${props.image})`;
const slug = props.title.toLowerCase().replace(/\s+/g, "-");

    return (
        <div className="service-banner" style={{backgroundImage:imagePath}}>
            <div className="service-overlay">
                <a href={`leistungen/${slug}`} className="service-title">{props.title}</a>
                <div className="arrow-box">

                </div>
            </div>
        </div>
    )
}