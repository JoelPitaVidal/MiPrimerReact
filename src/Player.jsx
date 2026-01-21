function Player({ name, life, onChangeLife, disabled }) {
  const buttonStyle = {
    padding: "0.4rem",
    margin: "0.2rem",
    width: "45px",
    fontSize: "1rem",
    cursor: "pointer"
  }

  const addStyle = {
    ...buttonStyle,
    backgroundColor: "#4CAF50",
    color: "white"
  }

  const subStyle = {
    ...buttonStyle,
    backgroundColor: "#F44336",
    color: "white"
  }

  return (
    <div style={{ border: "1px solid black", padding: "1rem", width: "220px", textAlign: "center" }}>
      <h2>{name}</h2>
      <h3>Vida: {life}</h3>

      <div>
        <button style={addStyle} onClick={() => onChangeLife(1)} disabled={disabled}>+1</button>
        <button style={addStyle} onClick={() => onChangeLife(3)} disabled={disabled}>+3</button>
        <button style={addStyle} onClick={() => onChangeLife(5)} disabled={disabled}>+5</button>
      </div>

      <div style={{ marginTop: "0.5rem" }}>
        <button style={subStyle} onClick={() => onChangeLife(-1)} disabled={disabled}>-1</button>
        <button style={subStyle} onClick={() => onChangeLife(-3)} disabled={disabled}>-3</button>
        <button style={subStyle} onClick={() => onChangeLife(-5)} disabled={disabled}>-5</button>
      </div>
    </div>
  )
}

export default Player
