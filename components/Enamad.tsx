
export default function Enamad() {
    const code = "8iakZs69MynFU9WBnle5vewPf9KR37w6";

    return (
        <a
            href={`https://trustseal.enamad.ir/?id=451889&Code=${code}`}
            target="_blank"
            rel="noopener noreferrer"
        >
            <img
                src={`https://trustseal.enamad.ir/logo.aspx?id=451889&Code=${code}`}
                alt="نماد اعتماد الکترونیکی"
                referrerPolicy="origin"
                style={{
                    cursor: "pointer",
                    width: "100px",
                    height: "auto",
                }}
            />
        </a>
    );
}
