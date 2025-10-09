import {OgImageInput} from "./renderOgImage";

export function DefaultOgImage(props: OgImageInput) {
    const {siteName, title, description} = props;
    return (
        <div
            style={{
                width: `100%`,
                height: `100%`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "48px",
                color: "#141413",
                background: "linear-gradient(135deg, #f0eee6, #faf9f6)",
            }}
        >
            <div style={{fontSize: 64, fontWeight: 800}}>{siteName}</div>

            <div style={{display: "flex", flexDirection: "column", gap: "24px"}}>
                <h1 style={{fontSize: 120, fontWeight: 800, margin: 0}}>{title}</h1>
                {description && (
                    <p
                        style={{
                            fontSize: 56,
                            margin: 0,
                            maxWidth: "1000px",
                            opacity: 0.95,
                        }}
                    >
                        {description}
                    </p>
                )}
            </div>
        </div>
    )
}