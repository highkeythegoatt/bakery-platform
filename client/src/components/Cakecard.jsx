export default function Cakecard({ cake }) {
    return (
        <div>
            {cake.image && (
                <img
                    src={`http://localhost:5000${cake.image}`}
                    alt={cake.name}
                    style={{
                        width: "100%",
                        height: "200px",
                        objectFit: "cover"
                    }}
                />
            )}

            <h2>{cake.name}</h2>
            <h3>Rs. {cake.price}</h3>
        </div>
    );
}