import {Link} from 'react-router-dom'

export default function Cakecard({ cake }) {
    return (
        <Link to={`/menu/${cake._id}`}>
        
        <div>
            {cake.image && (
                <img
                    src={cake.image}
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
        </Link>
    );
}