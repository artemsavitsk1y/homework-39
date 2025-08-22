const Card =({title,description}) => {
    return (
        <div className="CardStateless">

            <h2>{title}</h2>
            <p>{description}</p>
        </div>
    )
}

export default Card;