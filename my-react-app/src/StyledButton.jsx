const buttonStyle = {
    backgroundColor: "blue",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
}

function StyledButton() {
    //inline style
    return <button style={buttonStyle}>Click Me!</button>
}

export default StyledButton